import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { createRecord, deleteRecord, updateRecord } from '../../firebase/firestoreService';
import type { StorageFolder } from '../../firebase/storage';
import { ConfirmDialog } from './ConfirmDialog';
import { FileUploadField } from './FileUploadField';
import { Modal } from '../Modal';
import { EmptyState } from '../EmptyState';
import { useToast } from '../Toast';

export type FieldType =
  | 'text'
  | 'textarea'
  | 'select'
  | 'number'
  | 'checkbox'
  | 'date'
  | 'list'
  | 'image'
  | 'file';

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  folder?: StorageFolder;
  defaultValue?: unknown;
  helperText?: string;
}

export interface ColumnConfig<T> {
  label: string;
  render: (item: T) => string;
}

interface CrudManagerProps<T extends { id: string; published?: boolean }> {
  collectionName: string;
  title: string;
  singularLabel: string;
  description?: string;
  fields: FieldConfig[];
  columns: ColumnConfig<T>[];
  loadItems: () => Promise<T[]>;
  getTitle: (item: T) => string;
  extraHeaderAction?: React.ReactNode;
}

export function CrudManager<T extends { id: string; published?: boolean }>({
  collectionName,
  title,
  singularLabel,
  description,
  fields,
  columns,
  loadItems,
  getTitle,
  extraHeaderAction,
}: CrudManagerProps<T>) {
  const { showToast } = useToast();
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<T | null>(null);
  const [formState, setFormState] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<T | null>(null);
  const [deleting, setDeleting] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await loadItems();
      setItems(data);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to load records.');
    } finally {
      setLoading(false);
    }
  }, [loadItems, showToast]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const openCreate = () => {
    const initial: Record<string, unknown> = {};
    for (const f of fields) {
      if (f.defaultValue !== undefined) {
        initial[f.key] = f.defaultValue;
      } else if (f.type === 'checkbox') {
        initial[f.key] = f.key === 'published';
      } else if (f.type === 'number') {
        initial[f.key] = items.length + 1;
      } else if (f.type === 'date') {
        initial[f.key] = new Date().toISOString().slice(0, 10);
      } else {
        initial[f.key] = '';
      }
    }
    setEditing(null);
    setFormState(initial);
    setModalOpen(true);
  };

  const openEdit = (item: T) => {
    const next: Record<string, unknown> = {};
    const record = item as unknown as Record<string, unknown>;
    for (const f of fields) {
      const raw = record[f.key];
      if (f.type === 'list') {
        next[f.key] = Array.isArray(raw) ? raw.join(', ') : '';
      } else if (f.type === 'checkbox') {
        next[f.key] = Boolean(raw);
      } else if (f.type === 'number') {
        next[f.key] = typeof raw === 'number' ? raw : 0;
      } else {
        next[f.key] = raw ?? '';
      }
    }
    setEditing(item);
    setFormState(next);
    setModalOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const payload: Record<string, unknown> = {};

    for (const f of fields) {
      const raw = formState[f.key];
      if (f.type === 'checkbox') {
        payload[f.key] = Boolean(raw);
      } else if (f.type === 'number') {
        payload[f.key] = Number(raw) || 0;
      } else if (f.type === 'list') {
        payload[f.key] = String(raw || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      } else {
        const val = String(raw ?? '').trim();
        if (f.required && !val) {
          showToast('error', `Please fill in "${f.label}".`);
          return;
        }
        payload[f.key] = val;
      }
    }

    setSaving(true);
    try {
      const entityTitle = String(payload[fields[0]?.key] || singularLabel);
      if (editing) {
        await updateRecord(collectionName, editing.id, payload, entityTitle);
        showToast('success', `${singularLabel} updated.`);
      } else {
        await createRecord(collectionName, payload, entityTitle);
        showToast('success', `${singularLabel} created.`);
      }
      setModalOpen(false);
      await refresh();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteRecord(collectionName, deleteTarget.id, getTitle(deleteTarget));
      showToast('success', `${singularLabel} deleted.`);
      setDeleteTarget(null);
      await refresh();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = items.filter((item) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return getTitle(item).toLowerCase().includes(q) || JSON.stringify(item).toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-en text-xl font-bold text-[#0B1D3A]">{title}</h2>
          {description && <p className="mt-1 text-sm text-[#102A56]/70">{description}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {extraHeaderAction}
          <button
            type="button"
            onClick={openCreate}
            className="font-en inline-flex items-center gap-1.5 rounded-lg bg-[#102A56] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B1D3A] cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add {singularLabel}
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#102A56]/45" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${title.toLowerCase()}...`}
          className="font-en w-full rounded-lg border border-[#102A56]/15 bg-white py-2 pl-9 pr-3 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
        />
      </div>

      {loading ? (
        <div className="h-48 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={`No ${title.toLowerCase()} found`}
          description={`Click "Add ${singularLabel}" to create your first record in Firestore.`}
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-white border border-[#102A56]/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#EAF6FF] text-[#0B1D3A]">
              <tr>
                {columns.map((col) => (
                  <th key={col.label} className="font-en px-4 py-3 text-xs font-semibold whitespace-nowrap">
                    {col.label}
                  </th>
                ))}
                <th className="font-en px-4 py-3 text-xs font-semibold text-right whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#102A56]/8">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#F7FAFE]">
                  {columns.map((col) => (
                    <td key={col.label} className="px-4 py-3 text-sm text-[#102A56]/85 max-w-xs truncate">
                      {col.render(item)}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        aria-label={`Edit ${getTitle(item)}`}
                        className="rounded-lg p-1.5 text-[#102A56] hover:bg-[#EAF6FF] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        aria-label={`Delete ${getTitle(item)}`}
                        className="rounded-lg p-1.5 text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${singularLabel}` : `Add ${singularLabel}`}
        size="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          {fields.map((f) => {
            if (f.type === 'image' || f.type === 'file') {
              return (
                <FileUploadField
                  key={f.key}
                  label={f.label + (f.required ? ' *' : '')}
                  value={String(formState[f.key] ?? '')}
                  onChange={(url) => setFormState({ ...formState, [f.key]: url })}
                  folder={f.folder || 'gallery'}
                  accept={f.type === 'image' ? 'image' : 'docOrImage'}
                />
              );
            }
            if (f.type === 'checkbox') {
              return (
                <label key={f.key} className="flex items-center gap-2.5 text-sm font-medium text-[#0B1D3A] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={Boolean(formState[f.key])}
                    onChange={(e) => setFormState({ ...formState, [f.key]: e.target.checked })}
                    className="h-4 w-4 accent-[#102A56]"
                  />
                  <span>{f.label}</span>
                </label>
              );
            }
            if (f.type === 'textarea') {
              return (
                <div key={f.key}>
                  <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">
                    {f.label}{f.required ? ' *' : ''}
                  </label>
                  <textarea
                    rows={4}
                    value={String(formState[f.key] ?? '')}
                    onChange={(e) => setFormState({ ...formState, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
                  />
                </div>
              );
            }
            if (f.type === 'select') {
              return (
                <div key={f.key}>
                  <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">
                    {f.label}{f.required ? ' *' : ''}
                  </label>
                  <select
                    value={String(formState[f.key] ?? '')}
                    onChange={(e) => setFormState({ ...formState, [f.key]: e.target.value })}
                    className="w-full rounded-lg border border-[#102A56]/15 bg-white px-3 py-2 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
                  >
                    <option value="">Select {f.label}</option>
                    {(f.options || []).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              );
            }
            return (
              <div key={f.key}>
                <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">
                  {f.label}{f.required ? ' *' : ''}
                </label>
                <input
                  type={f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text'}
                  value={String(formState[f.key] ?? '')}
                  onChange={(e) => setFormState({ ...formState, [f.key]: e.target.value })}
                  placeholder={f.placeholder}
                  className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
                />
                {f.helperText && (
                  <p className="mt-1 text-xs text-[#102A56]/55">{f.helperText}</p>
                )}
              </div>
            );
          })}

          <div className="pt-4 border-t border-[#102A56]/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-[#102A56]/20 px-4 py-2 text-sm font-medium text-[#102A56] hover:bg-[#F7FAFE] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#102A56] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0B1D3A] disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete ${singularLabel}`}
        description={`Are you sure you want to permanently delete "${deleteTarget ? getTitle(deleteTarget) : ''}"?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
