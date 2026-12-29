import { useState, type ReactNode } from 'react';
import { Link, NavLink, Navigate, useNavigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  CalendarDays,
  FileText,
  GraduationCap,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Inbox,
  Info,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Settings,
  ShieldAlert,
  UserCircle,
  Users,
  X,
  ClipboardList,
  Layers,
} from 'lucide-react';
import { useAuth } from '../../firebase/auth';

const SIDEBAR_ITEMS = [
  { to: '/admin', label: 'Dashboard Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/pages', label: 'Website Pages', icon: Layers },
  { to: '/admin/homepage', label: 'Homepage Settings', icon: Home },
  { to: '/admin/about', label: 'About Management', icon: Info },
  { to: '/admin/classes', label: 'Class Management', icon: BookOpen },
  { to: '/admin/teachers', label: 'Teacher Management', icon: Users },
  { to: '/admin/routine', label: 'Routine Management', icon: CalendarDays },
  { to: '/admin/exams', label: 'Exam Management', icon: ClipboardList },
  { to: '/admin/results', label: 'Results Management', icon: GraduationCap },
  { to: '/admin/notices', label: 'Notice Management', icon: Bell },
  { to: '/admin/materials', label: 'Study Materials', icon: FileText },
  { to: '/admin/gallery', label: 'Gallery Management', icon: ImageIcon },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/inquiries', label: 'Admission Inquiries', icon: Inbox },
  { to: '/admin/messages', label: 'Contact Messages', icon: Mail },
  { to: '/admin/faq', label: 'FAQ Management', icon: HelpCircle },
  { to: '/admin/settings', label: 'Website Settings', icon: Settings },
  { to: '/admin/profile', label: 'Admin Profile', icon: UserCircle },
];

export function AdminLayout({ title, children }: { title: string; children: ReactNode }) {
  const { user, authReady, isAdmin, adminChecked, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  if (!authReady || (user && !adminChecked)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FAFE] text-[#102A56]">
        <div className="text-center space-y-2">
          <div className="h-8 w-8 mx-auto rounded-full border-2 border-[#42B9F5] border-t-[#102A56] animate-spin" />
          <p className="text-sm font-medium">অ্যাডমিন প্যানেল যাচাই করা হচ্ছে...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FAFE] px-6 py-12">
        <div className="max-w-md w-full rounded-2xl bg-white border border-[#102A56]/10 p-8 text-center shadow-sm space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-700">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-[#0B1D3A]">অনুমোদিত নয় (Unauthorized)</h1>
          <p className="text-sm text-[#102A56]/75 leading-relaxed">
            আপনার অ্যাকাউন্ট ({user.email}) এই প্রতিষ্ঠানের অ্যাডমিন হিসেবে নিবন্ধিত নয়। নিরাপত্তার স্বার্থে ড্যাশবোর্ডে প্রবেশাধিকার সীমাবদ্ধ।
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/admin/login');
              }}
              className="rounded-lg bg-[#102A56] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1D3A] cursor-pointer"
            >
              Sign Out
            </button>
            <Link
              to="/"
              className="rounded-lg border border-[#102A56]/15 px-5 py-2.5 text-sm font-medium text-[#102A56] hover:bg-[#EAF6FF]"
            >
              Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navContent = (
    <div className="flex h-full flex-col bg-[#102A56] text-white">
      <div className="flex items-center justify-between px-5 h-16 border-b border-white/10 shrink-0">
        <Link to="/admin" className="font-en text-base font-bold tracking-tight whitespace-nowrap">
          Anuprerona <span className="text-[#42B9F5]">Admin</span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden rounded-lg p-1.5 text-white/70 hover:bg-white/10 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
        {SIDEBAR_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `font-en flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-white text-[#102A56] shadow-sm border border-white/70'
                  : 'text-white/75 hover:bg-white/5 hover:text-white border border-transparent'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3 shrink-0 space-y-1">
        <Link
          to="/"
          className="font-en block rounded-lg px-3 py-2 text-xs font-medium text-white/75 hover:bg-white/5 hover:text-white"
        >
          ← View Public Website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="font-en w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-300 hover:bg-red-500/10 cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F7FAFE]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[17rem] shrink-0 sticky top-0 h-screen">{navContent}</aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-[#0B1D3A]/60"
          onClick={() => setSidebarOpen(false)}
        >
          <aside className="w-64 max-w-[82vw] h-full" onClick={(e) => e.stopPropagation()}>
            {navContent}
          </aside>
        </div>
      )}

      {/* Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-[4.25rem] bg-white/95 backdrop-blur border-b border-[#102A56]/10 shadow-[0_4px_18px_rgba(11,29,58,0.04)] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden rounded-lg p-2 text-[#102A56] hover:bg-[#EAF6FF] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-en text-base sm:text-lg font-bold text-[#0B1D3A] truncate">
              {title}
            </h1>
          </div>
          <p className="font-en text-xs text-[#102A56]/60 truncate hidden sm:block">
            {user.email}
          </p>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[90rem] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
