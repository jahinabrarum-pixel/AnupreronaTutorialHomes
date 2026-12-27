import { useCallback, useEffect, useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import {
  deleteRecord,
  listAdmissionInquiries,
  listContactMessages,
  updateInquiryStatus,
  updateMessageStatus,
} from '../../firebase/firestoreService';
import type {
  AdmissionInquiry,
  ContactMessage,
  InquiryStatus,
  MessageStatus,
} from '../../types/models';
import { CLASS_LEVEL_OPTIONS } from '../../utils/defaults';
import { formatTimestamp } from '../../utils/validation';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { EmptyState } from '../../components/EmptyState';
import { useToast } from '../../components/Toast';

export function AdmissionInquiriesPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<AdmissionInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deleteTarget, setDeleteTarget] = useState<AdmissionInquiry | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await listAdmissionInquiries());
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to load inquiries.');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = items.filter((inq) => {
    if (classFilter !== 'All' && inq.className !== classFilter) return false;
    if (statusFilter !== 'All' && inq.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        inq.studentName.toLowerCase().includes(q) ||
        inq.guardianName.toLowerCase().includes(q) ||
        inq.phone.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const changeStatus = async (inq: AdmissionInquiry, status: InquiryStatus) => {
    try {
      await updateInquiryStatus(inq.id, status, inq.studentName);
      showToast('success', `Marked as ${status}.`);
      await load();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Status update failed.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-en text-xl font-bold text-[#0B1D3A]">Admission Inquiries</h2>
        <p className="text-sm text-[#102A56]/70 mt-1">
          Private admission requests submitted from the public website.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#102A56]/45" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student, guardian, phone..."
            className="font-en w-full rounded-lg border border-[#102A56]/15 bg-white py-2 pl-9 pr-3 text-sm"
          />
        </div>
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="font-en rounded-lg border border-[#102A56]/15 bg-white px-3 py-2 text-sm"
        >
          <option value="All">All Classes</option>
          {CLASS_LEVEL_OPTIONS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="font-en rounded-lg border border-[#102A56]/15 bg-white px-3 py-2 text-sm"
        >
          <option value="All">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="contacted">Contacted</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {loading ? (
        <div className="h-48 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />
      ) : filtered.length === 0 ? (
        <EmptyState title="No admission inquiries found" />
      ) : (
        <div className="space-y-3">
          {filtered.map((inq) => (
            <div
              key={inq.id}
              className="rounded-2xl bg-white border border-[#102A56]/10 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-base font-bold text-[#0B1D3A]">
                  {inq.studentName}{' '}
                  <span className="font-normal text-sm text-[#102A56]/60">
                    · {inq.className} · {formatTimestamp(inq.createdAt)}
                  </span>
                </p>
                <p className="text-sm text-[#102A56]/75">
                  অভিভাবক: {inq.guardianName} · ফোন: {inq.phone}
                </p>
                <p className="text-xs text-[#102A56]/65">ঠিকানা: {inq.address}</p>
                {inq.message && (
                  <p className="text-sm text-[#102A56]/80 pt-1">{inq.message}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  aria-label={`Status for ${inq.studentName}`}
                  value={inq.status}
                  onChange={(e) => void changeStatus(inq, e.target.value as InquiryStatus)}
                  className="font-en rounded-lg border border-[#102A56]/15 bg-[#F7FAFE] px-3 py-1.5 text-xs font-semibold text-[#0B1D3A]"
                >
                  <option value="pending">Pending</option>
                  <option value="contacted">Contacted</option>
                  <option value="completed">Completed</option>
                </select>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(inq)}
                  aria-label={`Delete inquiry from ${inq.studentName}`}
                  className="rounded-lg p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Inquiry"
        description={`Delete inquiry from "${deleteTarget?.studentName || ''}"?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await deleteRecord('admissionInquiries', deleteTarget.id, deleteTarget.studentName);
          setDeleteTarget(null);
          showToast('success', 'Inquiry deleted.');
          await load();
        }}
      />
    </div>
  );
}

export function ContactMessagesPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await listContactMessages());
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to load messages.');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = items.filter((m) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      m.phone.toLowerCase().includes(q) ||
      m.message.toLowerCase().includes(q)
    );
  });

  const changeStatus = async (m: ContactMessage, status: MessageStatus) => {
    try {
      await updateMessageStatus(m.id, status, m.name);
      showToast('success', `Marked as ${status}.`);
      await load();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Update failed.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-en text-xl font-bold text-[#0B1D3A]">Contact Messages</h2>
        <p className="text-sm text-[#102A56]/70 mt-1">
          Private messages submitted from the Contact page.
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#102A56]/45" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search messages..."
          className="font-en w-full rounded-lg border border-[#102A56]/15 bg-white py-2 pl-9 pr-3 text-sm"
        />
      </div>

      {loading ? (
        <div className="h-48 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />
      ) : filtered.length === 0 ? (
        <EmptyState title="No contact messages found" />
      ) : (
        <div className="space-y-3">
          {filtered.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl bg-white border border-[#102A56]/10 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-base font-bold text-[#0B1D3A]">
                  {m.name}{' '}
                  <span className="font-normal text-sm text-[#102A56]/60">
                    · {m.phone} · {formatTimestamp(m.createdAt)}
                  </span>
                </p>
                <p className="text-sm text-[#102A56]/80 whitespace-pre-line">{m.message}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select
                  aria-label={`Status for ${m.name}`}
                  value={m.status}
                  onChange={(e) => void changeStatus(m, e.target.value as MessageStatus)}
                  className="font-en rounded-lg border border-[#102A56]/15 bg-[#F7FAFE] px-3 py-1.5 text-xs font-semibold text-[#0B1D3A]"
                >
                  <option value="unread">Unread</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(m)}
                  aria-label={`Delete message from ${m.name}`}
                  className="rounded-lg p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Message"
        description={`Delete message from "${deleteTarget?.name || ''}"?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await deleteRecord('contactMessages', deleteTarget.id, deleteTarget.name);
          setDeleteTarget(null);
          showToast('success', 'Message deleted.');
          await load();
        }}
      />
    </div>
  );
}
