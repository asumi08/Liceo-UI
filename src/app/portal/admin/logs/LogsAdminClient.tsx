"use client";

import { useMemo, useState } from "react";
import DataTable from "@/components/admin/DataTable";
import { FormField, TextInput } from "@/components/admin/FormField";
import Pagination from "@/components/admin/Pagination";
import { AdminQueryStatus, useAdminQuery } from "@/components/admin/useAdminQuery";
import { listLogs } from "@/lib/api/admin";
import type { AuditLogRead } from "@/lib/api/types";

export default function LogsAdminClient() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("");
  const [resourceType, setResourceType] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const params = useMemo(
    () => ({
      page,
      page_size: 50,
      q: query || undefined,
      action: action || undefined,
      resource_type: resourceType || undefined,
    }),
    [page, query, action, resourceType],
  );

  const { data, loading, error, reload } = useAdminQuery(
    () => listLogs(params),
    `${page}:${query}:${action}:${resourceType}`,
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-4xl tracking-wide text-bone-100">AUDIT LOGS</h1>
        <p className="mt-1 text-sm text-bone-100/50">
          Track admin actions with before and after snapshots.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <FormField label="Search">
          <TextInput
            placeholder="Summary, email, resource..."
            value={query}
            onChange={(e) => {
              setPage(1);
              setQuery(e.target.value);
            }}
          />
        </FormField>
        <FormField label="Action">
          <TextInput
            placeholder="create, update, delete..."
            value={action}
            onChange={(e) => {
              setPage(1);
              setAction(e.target.value);
            }}
          />
        </FormField>
        <FormField label="Resource Type">
          <TextInput
            placeholder="user, event, product..."
            value={resourceType}
            onChange={(e) => {
              setPage(1);
              setResourceType(e.target.value);
            }}
          />
        </FormField>
      </div>

      <AdminQueryStatus loading={loading} error={error} onRetry={() => void reload()} />

      {data ? (
        <>
          <DataTable
            rows={data.items}
            rowKey={(row) => row.id}
            columns={[
              {
                key: "time",
                header: "Time",
                render: (row) => new Date(row.created_at).toLocaleString(),
              },
              {
                key: "actor",
                header: "Actor",
                render: (row) => row.actor_email ?? row.actor_id ?? "-",
              },
              { key: "action", header: "Action", render: (row) => row.action },
              {
                key: "resource",
                header: "Resource",
                render: (row) => `${row.resource_type}${row.resource_id ? `:${row.resource_id}` : ""}`,
              },
              { key: "summary", header: "Summary", render: (row) => row.summary },
              {
                key: "expand",
                header: "Details",
                render: (row) => (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((current) => (current === row.id ? null : row.id))
                    }
                    className="text-xs font-bold uppercase tracking-[0.12em] text-gold-400"
                  >
                    {expandedId === row.id ? "Hide" : "View"}
                  </button>
                ),
              },
            ]}
          />

          {data.items.map((row) =>
            expandedId === row.id ? (
              <LogDetail key={`detail-${row.id}`} log={row} />
            ) : null,
          )}

          <Pagination
            page={data.page}
            pages={data.pages}
            total={data.total}
            pageSize={data.page_size}
            onPageChange={setPage}
          />
        </>
      ) : null}
    </div>
  );
}

function LogDetail({ log }: { log: AuditLogRead }) {
  return (
    <div className="grid gap-4 rounded-2xl border border-bone-100/10 bg-ink-800 p-4 lg:grid-cols-2">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-bone-100/45">
          Before
        </p>
        <pre className="max-h-64 overflow-auto rounded-xl bg-ink-950 p-3 text-xs text-bone-100/70">
          {JSON.stringify(log.before, null, 2) ?? "null"}
        </pre>
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-bone-100/45">
          After
        </p>
        <pre className="max-h-64 overflow-auto rounded-xl bg-ink-950 p-3 text-xs text-bone-100/70">
          {JSON.stringify(log.after, null, 2) ?? "null"}
        </pre>
      </div>
      <div className="lg:col-span-2 text-xs text-bone-100/40">
        IP: {log.ip_address ?? "-"} | Request: {log.request_id ?? "-"}
      </div>
    </div>
  );
}
