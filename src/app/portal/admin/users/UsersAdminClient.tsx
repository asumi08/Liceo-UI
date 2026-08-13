"use client";

import { useMemo, useState } from "react";
import ConfirmButton from "@/components/admin/ConfirmButton";
import DataTable from "@/components/admin/DataTable";
import {
  CheckboxInput,
  FormField,
  SelectInput,
  TextInput,
} from "@/components/admin/FormField";
import Modal from "@/components/admin/Modal";
import Pagination from "@/components/admin/Pagination";
import StatusBadge from "@/components/admin/StatusBadge";
import { AdminQueryStatus, useAdminQuery } from "@/components/admin/useAdminQuery";
import {
  createUser,
  deleteUser,
  listUsers,
  updateUser,
} from "@/lib/api/admin";
import type { AdminUserCreate, AdminUserUpdate, UserRead } from "@/lib/api/types";
import { ROLE_LABELS, type Role } from "@/lib/security/rbac";

const emptyCreate: AdminUserCreate = {
  registration_id: "",
  email: "",
  password: "",
  display_name: "",
  username: "",
  course: "",
  year_level: "",
  role: "member",
  is_active: true,
};

export default function UsersAdminClient() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<UserRead | null>(null);
  const [form, setForm] = useState<AdminUserCreate | AdminUserUpdate>(emptyCreate);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const params = useMemo(
    () => ({ page, page_size: 20, q: query || undefined }),
    [page, query],
  );

  const { data, loading, error, reload } = useAdminQuery(
    () => listUsers(params),
    `${page}:${query}`,
  );

  const openCreate = () => {
    setEditing(null);
    setForm(emptyCreate);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (user: UserRead) => {
    setEditing(user);
    setForm({
      display_name: user.display_name,
      username: user.username,
      email: user.email,
      course: user.course,
      year_level: user.year_level,
      bio: user.bio,
      role: user.role,
      is_active: user.is_active,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await updateUser(editing.id, form as AdminUserUpdate);
      } else {
        await createUser(form as AdminUserCreate);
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
          <h1 className="font-display text-4xl tracking-wide text-bone-100">USERS</h1>
          <p className="mt-1 text-sm text-bone-100/50">Create and manage member accounts.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-xl bg-crimson-600 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-bone-100 hover:bg-crimson-500"
        >
          New User
        </button>
      </header>

      <div className="flex gap-3">
        <TextInput
          placeholder="Search users..."
          value={query}
          onChange={(e) => {
            setPage(1);
            setQuery(e.target.value);
          }}
        />
      </div>

      <AdminQueryStatus loading={loading} error={error} onRetry={() => void reload()} />

      {data ? (
        <>
          <DataTable
            rows={data.items}
            rowKey={(row) => row.id}
            columns={[
              {
                key: "registration",
                header: "ID",
                render: (row) => (
                  <span className="font-mono text-xs text-champagne-400">
                    {row.registration_id}
                  </span>
                ),
              },
              {
                key: "name",
                header: "Name",
                render: (row) => (
                  <div>
                    <p className="font-semibold text-bone-100">{row.display_name}</p>
                    <p className="text-xs text-bone-100/45">@{row.username}</p>
                  </div>
                ),
              },
              { key: "email", header: "Email", render: (row) => row.email },
              {
                key: "role",
                header: "Role",
                render: (row) => <StatusBadge value={ROLE_LABELS[row.role]} />,
              },
              {
                key: "status",
                header: "Status",
                render: (row) => (
                  <StatusBadge value={row.is_active ? "active" : "inactive"} />
                ),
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
                        await deleteUser(row.id);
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
        title={editing ? "Edit User" : "Create User"}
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
              <FormField label="Registration ID">
                <TextInput
                  value={(form as AdminUserCreate).registration_id}
                  onChange={(e) =>
                    setForm({ ...form, registration_id: e.target.value.toUpperCase() })
                  }
                  placeholder="LEC-2026-00001"
                />
              </FormField>
              <FormField label="Password">
                <TextInput
                  type="password"
                  value={(form as AdminUserCreate).password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </FormField>
            </>
          ) : null}
          <FormField label="Display Name">
            <TextInput
              value={String(form.display_name ?? "")}
              onChange={(e) => setForm({ ...form, display_name: e.target.value })}
            />
          </FormField>
          <FormField label="Username">
            <TextInput
              value={String(form.username ?? "")}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </FormField>
          <FormField label="Email">
            <TextInput
              type="email"
              value={String(form.email ?? "")}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </FormField>
          <FormField label="Course">
            <TextInput
              value={String(form.course ?? "")}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
            />
          </FormField>
          <FormField label="Year Level">
            <TextInput
              value={String(form.year_level ?? "")}
              onChange={(e) => setForm({ ...form, year_level: e.target.value })}
            />
          </FormField>
          <FormField label="Role">
            <SelectInput
              value={String(form.role ?? "member")}
              onChange={(e) => setForm({ ...form, role: e.target.value as Role })}
            >
              <option value="member">Member</option>
              <option value="officer">Officer</option>
              <option value="admin">Admin</option>
            </SelectInput>
          </FormField>
          <CheckboxInput
            label="Active account"
            checked={Boolean(form.is_active ?? true)}
            onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
          />
          {editing ? (
            <FormField label="New Password (optional)">
              <TextInput
                type="password"
                value={String((form as AdminUserUpdate).password ?? "")}
                onChange={(e) => setForm({ ...form, password: e.target.value || undefined })}
              />
            </FormField>
          ) : null}
        </div>
      </Modal>
    </div>
  );
}
