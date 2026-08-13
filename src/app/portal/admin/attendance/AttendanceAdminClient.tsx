"use client";

import { useMemo, useState } from "react";
import ConfirmButton from "@/components/admin/ConfirmButton";
import DataTable from "@/components/admin/DataTable";
import { FormField, SelectInput, TextInput } from "@/components/admin/FormField";
import Modal from "@/components/admin/Modal";
import Pagination from "@/components/admin/Pagination";
import StatusBadge from "@/components/admin/StatusBadge";
import { AdminQueryStatus, useAdminQuery } from "@/components/admin/useAdminQuery";
import {
  createAttendance,
  deleteAttendance,
  listAttendance,
  updateAttendance,
} from "@/lib/api/admin";
import type {
  AdminAttendanceCreate,
  AdminAttendanceRead,
  AdminAttendanceUpdate,
  AttendanceMethod,
  AttendanceStatus,
} from "@/lib/api/types";

const emptyCreate: AdminAttendanceCreate = {
  user_id: "",
  event_id: "",
  method: "manual",
  status: "present",
};

export default function AttendanceAdminClient() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminAttendanceRead | null>(null);
  const [form, setForm] = useState<AdminAttendanceCreate | AdminAttendanceUpdate>(
    emptyCreate,
  );
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const params = useMemo(
    () => ({ page, page_size: 20, q: query || undefined }),
    [page, query],
  );

  const { data, loading, error, reload } = useAdminQuery(
    () => listAttendance(params),
    `${page}:${query}`,
  );

  const openCreate = () => {
    setEditing(null);
    setForm(emptyCreate);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (record: AdminAttendanceRead) => {
    setEditing(record);
    setForm({
      method: record.method,
      status: record.status,
      scanned_at: record.scanned_at,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await updateAttendance(editing.id, form as AdminAttendanceUpdate);
      } else {
        await createAttendance(form as AdminAttendanceCreate);
      }
      setModalOpen(false);
      await reload();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl tracking-wide text-bone-100">
            ATTENDANCE
          </h1>
          <p className="mt-1 text-sm text-bone-100/50">
            Record and adjust event check-ins.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-xl bg-crimson-600 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-bone-100 hover:bg-crimson-500"
        >
          New Record
        </button>
      </header>

      <TextInput
        placeholder="Search attendance..."
        value={query}
        onChange={(e) => {
          setPage(1);
          setQuery(e.target.value);
        }}
      />

      <AdminQueryStatus loading={loading} error={error} onRetry={() => void reload()} />

      {data ? (
        <>
          <DataTable
            rows={data.items}
            rowKey={(row) => row.id}
            columns={[
              {
                key: "member",
                header: "Member",
                render: (row) => row.display_name ?? row.registration_id ?? row.user_id,
              },
              {
                key: "event",
                header: "Event",
                render: (row) => row.event_title ?? row.event_id,
              },
              {
                key: "method",
                header: "Method",
                render: (row) => <StatusBadge value={row.method} />,
              },
              {
                key: "status",
                header: "Status",
                render: (row) => <StatusBadge value={row.status} />,
              },
              {
                key: "scanned",
                header: "Scanned",
                render: (row) => new Date(row.scanned_at).toLocaleString(),
              },
              {
                key: "actions",
                header: "Actions",
                render: (row) => (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(row)}
                      className="text-xs font-bold uppercase tracking-[0.12em] text-gold-400"
                    >
                      Edit
                    </button>
                    <ConfirmButton
                      label="Delete"
                      onConfirm={async () => {
                        await deleteAttendance(row.id);
                        await reload();
                      }}
                    />
                  </div>
                ),
              },
            ]}
          />
          <Pagination
            page={data.page}
            pages={data.pages}
            total={data.total}
            pageSize={data.page_size}
            onPageChange={setPage}
          />
        </>
      ) : null}

      <Modal
        open={modalOpen}
        title={editing ? "Edit Attendance" : "Create Attendance"}
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-bone-100/55"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void save()}
              className="rounded-lg bg-gold-500 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-900 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          {formError ? <p className="text-xs text-crimson-400">{formError}</p> : null}
          {!editing ? (
            <>
              <FormField label="User ID (UUID)">
                <TextInput
                  value={(form as AdminAttendanceCreate).user_id}
                  onChange={(e) => setForm({ ...form, user_id: e.target.value })}
                />
              </FormField>
              <FormField label="Event ID (UUID)">
                <TextInput
                  value={(form as AdminAttendanceCreate).event_id}
                  onChange={(e) => setForm({ ...form, event_id: e.target.value })}
                />
              </FormField>
            </>
          ) : null}
          <FormField label="Method">
            <SelectInput
              value={String(form.method ?? "manual")}
              onChange={(e) =>
                setForm({ ...form, method: e.target.value as AttendanceMethod })
              }
            >
              <option value="rfid">RFID</option>
              <option value="qr">QR</option>
              <option value="manual">Manual</option>
            </SelectInput>
          </FormField>
          <FormField label="Status">
            <SelectInput
              value={String(form.status ?? "present")}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as AttendanceStatus })
              }
            >
              <option value="present">Present</option>
              <option value="late">Late</option>
              <option value="absent">Absent</option>
            </SelectInput>
          </FormField>
        </div>
      </Modal>
    </div>
  );
}
