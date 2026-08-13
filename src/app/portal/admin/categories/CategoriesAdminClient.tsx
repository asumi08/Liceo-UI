"use client";

import { useMemo, useState } from "react";
import ConfirmButton from "@/components/admin/ConfirmButton";
import DataTable from "@/components/admin/DataTable";
import { FormField, TextArea, TextInput } from "@/components/admin/FormField";
import Modal from "@/components/admin/Modal";
import Pagination from "@/components/admin/Pagination";
import { AdminQueryStatus, useAdminQuery } from "@/components/admin/useAdminQuery";
import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory,
} from "@/lib/api/admin";
import type { CategoryCreate, CategoryRead, CategoryUpdate } from "@/lib/api/types";

const emptyCreate: CategoryCreate = {
  name: "",
  slug: "",
  description: "",
};

export default function CategoriesAdminClient() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CategoryRead | null>(null);
  const [form, setForm] = useState<CategoryCreate | CategoryUpdate>(emptyCreate);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const params = useMemo(
    () => ({ page, page_size: 20, q: query || undefined }),
    [page, query],
  );

  const { data, loading, error, reload } = useAdminQuery(
    () => listCategories(params),
    `${page}:${query}`,
  );

  const openCreate = () => {
    setEditing(null);
    setForm(emptyCreate);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (item: CategoryRead) => {
    setEditing(item);
    setForm({
      name: item.name,
      slug: item.slug,
      description: item.description,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await updateCategory(editing.id, form as CategoryUpdate);
      } else {
        await createCategory(form as CategoryCreate);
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
            CATEGORIES
          </h1>
          <p className="mt-1 text-sm text-bone-100/50">Shop product categories.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-xl bg-crimson-600 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-bone-100 hover:bg-crimson-500"
        >
          New Category
        </button>
      </header>

      <TextInput
        placeholder="Search categories..."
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
              { key: "name", header: "Name", render: (row) => row.name },
              { key: "slug", header: "Slug", render: (row) => row.slug },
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
                        await deleteCategory(row.id);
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
        title={editing ? "Edit Category" : "Create Category"}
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
          <FormField label="Name">
            <TextInput
              value={String(form.name ?? "")}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </FormField>
          <FormField label="Slug">
            <TextInput
              value={String(form.slug ?? "")}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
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
