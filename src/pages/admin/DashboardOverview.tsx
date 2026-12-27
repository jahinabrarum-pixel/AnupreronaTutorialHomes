import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  FileText,
  Image as ImageIcon,
  Inbox,
  Mail,
  PlusCircle,
  Users,
} from 'lucide-react';
import {
  getDashboardCounts,
  initializeDefaultClasses,
  listAdmissionInquiries,
  listRecentActivity,
  type DashboardCounts,
} from '../../firebase/firestoreService';
import type { ActivityLog, AdmissionInquiry } from '../../types/models';
import { formatTimestamp } from '../../utils/validation';
import { useToast } from '../../components/Toast';

export function DashboardOverview() {
  const { showToast } = useToast();
  const [counts, setCounts] = useState<DashboardCounts | null>(null);
  const [activity, setActivity] = useState<ActivityLog[]>([]);
  const [recentInquiries, setRecentInquiries] = useState<AdmissionInquiry[]>([]);
  const [initializing, setInitializing] = useState(false);

  const load = async () => {
    const [c, a, inq] = await Promise.all([
      getDashboardCounts(),
      listRecentActivity(8),
      listAdmissionInquiries().catch(() => []),
    ]);
    setCounts(c);
    setActivity(a);
    setRecentInquiries(inq.slice(0, 5));
  };

  useEffect(() => {
    void load();
  }, []);

  const handleInitClasses = async () => {
    setInitializing(true);
    try {
      const created = await initializeDefaultClasses();
      if (created > 0) {
        showToast('success', `Initialized ${created} default classes (Class 6–10) in Firestore.`);
        await load();
      } else {
        showToast('success', 'Classes already exist in Firestore.');
      }
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to initialize classes.');
    } finally {
      setInitializing(false);
    }
  };

  const statCards = [
    { label: 'Total Classes', value: counts?.classes ?? '—', icon: BookOpen, to: '/admin/classes' },
    { label: 'Total Teachers', value: counts?.teachers ?? '—', icon: Users, to: '/admin/teachers' },
    { label: 'Published Notices', value: counts?.publishedNotices ?? '—', icon: Bell, to: '/admin/notices' },
    { label: 'Study Materials', value: counts?.materials ?? '—', icon: FileText, to: '/admin/materials' },
    { label: 'Gallery Images', value: counts?.gallery ?? '—', icon: ImageIcon, to: '/admin/gallery' },
    { label: 'Pending Inquiries', value: counts?.pendingInquiries ?? '—', icon: Inbox, to: '/admin/inquiries' },
    { label: 'Unread Messages', value: counts?.unreadMessages ?? '—', icon: Mail, to: '/admin/messages' },
  ];

  return (
    <div className="space-y-8">
      {/* Live Counts */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="font-en text-xl font-bold text-[#0B1D3A]">Overview</h2>
            <p className="text-xs text-[#102A56]/60 mt-0.5">
              Live counts directly from Cloud Firestore.
            </p>
          </div>
          {counts && counts.classes === 0 && (
            <button
              type="button"
              onClick={handleInitClasses}
              disabled={initializing}
              className="font-en inline-flex items-center gap-1.5 rounded-lg bg-[#102A56] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B1D3A] disabled:opacity-60 cursor-pointer"
            >
              <PlusCircle className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
              {initializing ? 'Initializing...' : 'Initialize Class 6–10'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {statCards.map(({ label, value, icon: Icon, to }) => (
            <Link
              key={label}
              to={to}
              className="rounded-xl bg-white border border-[#102A56]/10 p-5 hover:border-[#42B9F5] transition-colors"
            >
              <div className="flex items-center justify-between text-[#102A56]/55">
                <span className="font-en text-xs font-medium">{label}</span>
                <Icon className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
              </div>
              <p className="font-en mt-3 text-2xl font-bold text-[#0B1D3A] tabular-nums">{value}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Inquiries & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl bg-white border border-[#102A56]/10 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#102A56]/8">
            <h3 className="font-en text-sm font-bold text-[#0B1D3A]">Recent Admission Inquiries</h3>
            <Link to="/admin/inquiries" className="font-en text-xs font-semibold text-[#102A56] hover:text-[#42B9F5]">
              View all
            </Link>
          </div>
          {recentInquiries.length === 0 ? (
            <p className="px-5 py-8 text-sm text-[#102A56]/60 text-center">No inquiries yet.</p>
          ) : (
            <ul className="divide-y divide-[#102A56]/8">
              {recentInquiries.map((inq) => (
                <li key={inq.id} className="px-5 py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0B1D3A] truncate">
                      {inq.studentName}
                    </p>
                    <p className="text-xs text-[#102A56]/60 truncate">
                      {inq.className} · {inq.phone}
                    </p>
                  </div>
                  <span className="font-en text-xs font-medium text-[#102A56]/70 capitalize shrink-0">
                    {inq.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl bg-white border border-[#102A56]/10 overflow-hidden">
          <div className="px-5 py-4 border-b border-[#102A56]/8">
            <h3 className="font-en text-sm font-bold text-[#0B1D3A]">Recent Admin Activity</h3>
          </div>
          {activity.length === 0 ? (
            <p className="px-5 py-8 text-sm text-[#102A56]/60 text-center">No recent activity logged.</p>
          ) : (
            <ul className="divide-y divide-[#102A56]/8">
              {activity.map((log) => (
                <li key={log.id} className="px-5 py-3.5">
                  <p className="text-sm font-medium text-[#0B1D3A]">
                    {log.action}
                    {log.entityTitle ? ` · ${log.entityTitle}` : ''}
                  </p>
                  <p className="font-en text-xs text-[#102A56]/55 mt-0.5 tabular-nums">
                    {log.actorEmail} · {formatTimestamp(log.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
