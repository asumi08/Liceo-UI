"use client";

import { useMemo, useState } from "react";
import ConfirmButton from "@/components/admin/ConfirmButton";
import DataTable from "@/components/admin/DataTable";
import {
  CheckboxInput,
  FormField,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/admin/FormField";
import Modal from "@/components/admin/Modal";
import Pagination from "@/components/admin/Pagination";
import StatusBadge from "@/components/admin/StatusBadge";
import { AdminQueryStatus, useAdminQuery } from "@/components/admin/useAdminQuery";
import {
  createProduct,
  deleteProduct,
  listCategories,
  listProducts,
  updateProduct,
} from "@/lib/api/admin";
import type { ProductCreate, ProductRead, ProductUpdate } from "@/lib/api/types";

const emptyCreate: ProductCreate = {
  slug: "",
  name: "",
  category_id: "",
  price: "0.00",
  stock: 0,
  is_active: true,
  span: "md:col-span-1 md:row-span-1",
  description: "",
};

export default function ProductsAdminClient() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProductRead | null>(null);
  const [form, setForm] = useState<ProductCreate | ProductUpdate>(emptyCreate);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const params = useMemo(
    () => ({ page, page_size: 20, q: query || undefined }),
    [page, query],
  );

  const { data, loading, error, reload } = useAdminQuery(
    () => listProducts(params),
    `${page}:${query}`,
  );

  const categoriesQuery = useAdminQuery(
    () => listCategories({ page: 1, page_size: 100 }),
    "categories-all",
  );

  const openCreate = () => {
    setEditing(null);
    const firstCategory = categoriesQuery.data?.items[0]?.id ?? "";
    setForm({ ...emptyCreate, category_id: firstCategory });
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (item: ProductRead) => {
    setEditing(item);
    setForm({
      name: item.name,
      category_id: item.category_id,
      price: String(item.price),
      image_url: item.image_url,
      tag: item.tag,
      span: item.span,
      description: item.description,
      stock: item.stock,
      is_active: item.is_active,
      sort_order: item.sort_order,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await updateProduct(editing.id, form as ProductUpdate);
      } else {
        await createProduct(form as ProductCreate);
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
          <h1 className="font-display text-4xl tracking-wide text-bone-100">PRODUCTS</h1>
          <p className="mt-1 text-sm text-bone-100/50">Manage shop inventory and pricing.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-xl bg-crimson-600 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-bone-100 hover:bg-crimson-500"
        >
          New Product
        </button>
      </header>

      <TextInput
        placeholder="Search products..."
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
              {
                key: "category",
                header: "Category",
                render: (row) => row.category_name ?? row.category_id,
              },
              {
                key: "price",
                header: "Price",
                render: (row) => `PHP ${row.price}`,
              },
              { key: "stock", header: "Stock", render: (row) => row.stock },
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
                        await deleteProduct(row.id);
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
        title={editing ? "Edit Product" : "Create Product"}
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
            <FormField label="Slug">
              <TextInput
                value={(form as ProductCreate).slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
              />
            </FormField>
          ) : null}
          <FormField label="Name">
            <TextInput
              value={String(form.name ?? "")}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </FormField>
          <FormField label="Category">
            <SelectInput
              value={String(form.category_id ?? "")}
              onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            >
              {(categoriesQuery.data?.items ?? []).map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </SelectInput>
          </FormField>
          <FormField label="Price">
            <TextInput
              type="number"
              step="0.01"
              min="0"
              value={String(form.price ?? "")}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
          </FormField>
          <FormField label="Stock">
            <TextInput
              type="number"
              min="0"
              value={String(form.stock ?? 0)}
              onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
            />
          </FormField>
          <FormField label="Tag">
            <TextInput
              value={String(form.tag ?? "")}
              onChange={(e) => setForm({ ...form, tag: e.target.value || null })}
            />
          </FormField>
          <FormField label="Image URL">
            <TextInput
              value={String(form.image_url ?? "")}
              onChange={(e) => setForm({ ...form, image_url: e.target.value || null })}
            />
          </FormField>
          <FormField label="Grid Span">
            <TextInput
              value={String(form.span ?? "")}
              onChange={(e) => setForm({ ...form, span: e.target.value })}
            />
          </FormField>
          <FormField label="Description">
            <TextArea
              value={String(form.description ?? "")}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </FormField>
          <CheckboxInput
            label="Active listing"
            checked={Boolean(form.is_active ?? true)}
            onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
          />
        </div>
      </Modal>
    </div>
  );
}
