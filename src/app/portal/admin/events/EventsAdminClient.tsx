"use client";

import { useMemo, useState } from "react";
import ConfirmButton from "@/components/admin/ConfirmButton";
import DataTable from "@/components/admin/DataTable";
import { FormField, SelectInput, TextArea, TextInput } from "@/components/admin/FormField";
import Modal from "@/components/admin/Modal";
import Pagination from "@/components/admin/Pagination";
import StatusBadge from "@/components/admin/StatusBadge";
import { AdminQueryStatus, useAdminQuery } from "@/components/admin/useAdminQuery";
import {
  createEvent,
  deleteEvent,
  listEvents,
  updateEvent,
} from "@/lib/api/admin";
import type { EventCreate, EventRead, EventUpdate } from "@/lib/api/types";

const emptyCreate: EventCreate = {
  slug: "",
  title: "",
  event_date: new Date().toISOString().slice(0, 10),
  venue: "",
  game: "",
  status: "upcoming",
  description: "",
};

export default function EventsAdminClient() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<EventRead | null>(null);
  const [form, setForm] = useState<EventCreate | EventUpdate>(emptyCreate);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const params = useMemo(
    () => ({ page, page_size: 20, q: query || undefined }),
    [page, query],
  );

  const { data, loading, error, reload } = useAdminQuery(
    () => listEvents(params),
    `${page}:${query}`,
  );

  const openCreate = () => {
    setEditing(null);
    setForm(emptyCreate);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (event: EventRead) => {
    setEditing(event);
    setForm({
      slug: event.slug,
      title: event.title,
      event_date: event.event_date,
      venue: event.venue,
      game: event.game,
      image_url: event.image_url,
      status: event.status,
      description: event.description,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await updateEvent(editing.id, form as EventUpdate);
      } else {
        await createEvent(form as EventCreate);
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
          <h1 className="font-display text-4xl tracking-wide text-bone-100">EVENTS</h1>
          <p className="mt-1 text-sm text-bone-100/50">Schedule and update org events.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-xl bg-crimson-600 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-bone-100 hover:bg-crimson-500"
        >
          New Event
        </button>
      </header>

      <TextInput
        placeholder="Search events..."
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
              { key: "title", header: "Title", render: (row) => row.title },
              { key: "date", header: "Date", render: (row) => row.event_date },
              { key: "game", header: "Game", render: (row) => row.game || "-" },
              {
                key: "status",
                header: "Status",
                render: (row) => <StatusBadge value={row.status} />,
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
                        await deleteEvent(row.id);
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
        title={editing ? "Edit Event" : "Create Event"}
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
          <FormField label="Slug">
            <TextInput
              value={String(form.slug ?? "")}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
          </FormField>
          <FormField label="Title">
            <TextInput
              value={String(form.title ?? "")}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </FormField>
          <FormField label="Event Date">
            <TextInput
              type="date"
              value={String(form.event_date ?? "")}
              onChange={(e) => setForm({ ...form, event_date: e.target.value })}
            />
          </FormField>
          <FormField label="Venue">
            <TextInput
              value={String(form.venue ?? "")}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
            />
          </FormField>
          <FormField label="Game">
            <TextInput
              value={String(form.game ?? "")}
              onChange={(e) => setForm({ ...form, game: e.target.value })}
            />
          </FormField>
          <FormField label="Status">
            <SelectInput
              value={String(form.status ?? "upcoming")}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value as EventCreate["status"],
                })
              }
            >
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </SelectInput>
          </FormField>
          <FormField label="Image URL">
            <TextInput
              value={String(form.image_url ?? "")}
              onChange={(e) => setForm({ ...form, image_url: e.target.value || null })}
            />
          </FormField>
          <FormField label="Description">
            <TextArea
              value={String(form.description ?? "")}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </FormField>
        </div>
      </Modal>
    </div>
  );
}
