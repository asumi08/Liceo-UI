"use client";

import { useMemo, useState } from "react";
import ConfirmButton from "@/components/admin/ConfirmButton";
import DataTable from "@/components/admin/DataTable";
import { FormField, SelectInput, TextInput } from "@/components/admin/FormField";
import Modal from "@/components/admin/Modal";
import Pagination from "@/components/admin/Pagination";
import StatusBadge from "@/components/admin/StatusBadge";
import { AdminQueryStatus, useAdminQuery } from "@/components/admin/useAdminQuery";
import { deleteOrder, listOrders, updateOrder } from "@/lib/api/admin";
import type { AdminOrderRead, OrderStatus } from "@/lib/api/types";

export default function OrdersAdminClient() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<AdminOrderRead | null>(null);
  const [status, setStatus] = useState<OrderStatus>("pending");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const params = useMemo(
    () => ({ page, page_size: 20, q: query || undefined }),
    [page, query],
  );

  const { data, loading, error, reload } = useAdminQuery(
    () => listOrders(params),
    `${page}:${query}`,
  );

  const openEdit = (order: AdminOrderRead) => {
    setEditing(order);
    setStatus(order.status);
    setNotes(order.notes ?? "");
    setFormError(null);
  };

  const save = async () => {
    if (!editing) return;
    setSaving(true);
    setFormError(null);
    try {
      await updateOrder(editing.id, { status, notes: notes || null });
      setEditing(null);
      await reload();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-4xl tracking-wide text-bone-100">ORDERS</h1>
        <p className="mt-1 text-sm text-bone-100/50">
          Review shop orders and update fulfillment status.
        </p>
      </header>

      <TextInput
        placeholder="Search orders..."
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
                key: "id",
                header: "Order",
                render: (row) => (
                  <span className="font-mono text-xs text-champagne-400">
                    {row.id.slice(0, 8)}
                  </span>
                ),
              },
              {
                key: "member",
                header: "Member",
                render: (row) => row.user_email ?? row.user_registration_id ?? row.user_id,
              },
              {
                key: "total",
                header: "Total",
                render: (row) => `PHP ${row.total_amount}`,
              },
              {
                key: "status",
                header: "Status",
                render: (row) => <StatusBadge value={row.status} />,
              },
              {
                key: "created",
                header: "Created",
                render: (row) => new Date(row.created_at).toLocaleString(),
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
                      Update
                    </button>
                    <ConfirmButton
                      label="Delete"
                      onConfirm={async () => {
                        await deleteOrder(row.id);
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
        open={Boolean(editing)}
        title="Update Order"
        onClose={() => setEditing(null)}
        footer={
          <>
            <button
              type="button"
              onClick={() => setEditing(null)}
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
          <FormField label="Status">
            <SelectInput
              value={status}
              onChange={(e) => setStatus(e.target.value as OrderStatus)}
            >
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="fulfilled">Fulfilled</option>
              <option value="cancelled">Cancelled</option>
            </SelectInput>
          </FormField>
          <FormField label="Notes">
            <TextInput value={notes} onChange={(e) => setNotes(e.target.value)} />
          </FormField>
        </div>
      </Modal>
    </div>
  );
}
