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
  awardAchievement,
  createAchievement,
  deleteAchievement,
  listAchievements,
  listAwards,
  updateAchievement,
} from "@/lib/api/admin";
import type {
  AchievementCreate,
  AchievementRarity,
  AchievementRead,
  AchievementUpdate,
} from "@/lib/api/types";

const emptyCreate: AchievementCreate = {
  slug: "",
  title: "",
  description: "",
  rarity: "common",
};

export default function AchievementsAdminClient() {
  const [page, setPage] = useState(1);
  const [awardPage, setAwardPage] = useState(1);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [awardOpen, setAwardOpen] = useState(false);
  const [editing, setEditing] = useState<AchievementRead | null>(null);
  const [form, setForm] = useState<AchievementCreate | AchievementUpdate>(emptyCreate);
  const [awardForm, setAwardForm] = useState({ user_id: "", achievement_id: "" });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const params = useMemo(
    () => ({ page, page_size: 20, q: query || undefined }),
    [page, query],
  );

  const { data, loading, error, reload } = useAdminQuery(
    () => listAchievements(params),
    `${page}:${query}`,
  );

  const awardsQuery = useAdminQuery(
    () => listAwards({ page: awardPage, page_size: 10 }),
    `awards:${awardPage}`,
  );

  const openCreate = () => {
    setEditing(null);
    setForm(emptyCreate);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (item: AchievementRead) => {
    setEditing(item);
    setForm({
      slug: item.slug,
      title: item.title,
      description: item.description,
      rarity: item.rarity,
      icon_url: item.icon_url,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await updateAchievement(editing.id, form as AchievementUpdate);
      } else {
        await createAchievement(form as AchievementCreate);
      }
      setModalOpen(false);
      await reload();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const submitAward = async () => {
    setSaving(true);
    setFormError(null);
    try {
      await awardAchievement(awardForm);
      setAwardOpen(false);
      setAwardForm({ user_id: "", achievement_id: "" });
      await awardsQuery.reload();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Award failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl tracking-wide text-bone-100">
            ACHIEVEMENTS
          </h1>
          <p className="mt-1 text-sm text-bone-100/50">
            Define badges and award them to members.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setFormError(null);
              setAwardOpen(true);
            }}
            className="rounded-xl border border-gold-500/30 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold-400"
          >
            Award Badge
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="rounded-xl bg-crimson-600 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-bone-100 hover:bg-crimson-500"
          >
            New Achievement
          </button>
        </div>
      </header>

      <TextInput
        placeholder="Search achievements..."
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
              { key: "slug", header: "Slug", render: (row) => row.slug },
              {
                key: "rarity",
                header: "Rarity",
                render: (row) => <StatusBadge value={row.rarity} />,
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
                        await deleteAchievement(row.id);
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

      <section>
        <h2 className="mb-4 font-display text-2xl tracking-wider text-bone-100">
          RECENT AWARDS
        </h2>
        <AdminQueryStatus
          loading={awardsQuery.loading}
          error={awardsQuery.error}
          onRetry={() => void awardsQuery.reload()}
        />
        {awardsQuery.data ? (
          <>
            <DataTable
              rows={awardsQuery.data.items}
              rowKey={(row) => `${row.id}-${row.unlocked_at ?? "pending"}`}
              columns={[
                { key: "title", header: "Achievement", render: (row) => row.title },
                {
                  key: "rarity",
                  header: "Rarity",
                  render: (row) => <StatusBadge value={row.rarity} />,
                },
                {
                  key: "unlocked",
                  header: "Unlocked",
                  render: (row) => row.unlocked_at ?? "-",
                },
              ]}
            />
            <Pagination
              page={awardsQuery.data.page}
              pages={awardsQuery.data.pages}
              total={awardsQuery.data.total}
              pageSize={awardsQuery.data.page_size}
              onPageChange={setAwardPage}
            />
          </>
        ) : null}
      </section>

      <Modal
        open={modalOpen}
        title={editing ? "Edit Achievement" : "Create Achievement"}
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
          <FormField label="Rarity">
            <SelectInput
              value={String(form.rarity ?? "common")}
              onChange={(e) =>
                setForm({ ...form, rarity: e.target.value as AchievementRarity })
              }
            >
              <option value="common">Common</option>
              <option value="rare">Rare</option>
              <option value="epic">Epic</option>
              <option value="legendary">Legendary</option>
            </SelectInput>
          </FormField>
          <FormField label="Icon URL">
            <TextInput
              value={String(form.icon_url ?? "")}
              onChange={(e) => setForm({ ...form, icon_url: e.target.value || null })}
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

      <Modal
        open={awardOpen}
        title="Award Achievement"
        onClose={() => setAwardOpen(false)}
        footer={
          <>
            <button
              type="button"
              onClick={() => setAwardOpen(false)}
              className="rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-bone-100/55"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void submitAward()}
              className="rounded-lg bg-gold-500 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-900 disabled:opacity-50"
            >
              {saving ? "Awarding..." : "Award"}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          {formError ? <p className="text-xs text-crimson-400">{formError}</p> : null}
          <FormField label="User ID (UUID)">
            <TextInput
              value={awardForm.user_id}
              onChange={(e) => setAwardForm({ ...awardForm, user_id: e.target.value })}
            />
          </FormField>
          <FormField label="Achievement ID (UUID)">
            <TextInput
              value={awardForm.achievement_id}
              onChange={(e) =>
                setAwardForm({ ...awardForm, achievement_id: e.target.value })
              }
            />
          </FormField>
        </div>
      </Modal>
    </div>
  );
}
