import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../../firebase/auth';
import {
  addAdminByUid,
  getAboutContent,
  getHomepageConfig,
  getSiteSettings,
  listAdmins,
  removeAdminByUid,
  saveAboutContent,
  saveHomepageConfig,
  saveSiteSettings,
} from '../../firebase/firestoreService';
import { useSite } from '../../firebase/useSite';
import type {
  AboutContent,
  AdminUser,
  HomepageConfig,
  HomepageSections,
  SiteSettings,
} from '../../types/models';
import { ADMIN_OWNER_EMAIL } from '../../utils/defaults';
import { FileUploadField } from '../../components/admin/FileUploadField';
import { useToast } from '../../components/Toast';

export function WebsitePagesOverview() {
  const pages = [
    { name: 'Home', path: '/', editor: '/admin/homepage' },
    { name: 'About Us', path: '/about', editor: '/admin/about' },
    { name: 'Our Classes', path: '/classes', editor: '/admin/classes' },
    { name: 'Our Teachers', path: '/teachers', editor: '/admin/teachers' },
    { name: 'Class Routine', path: '/routine', editor: '/admin/routine' },
    { name: 'Exam & Results', path: '/results', editor: '/admin/exams' },
    { name: 'Notice Board', path: '/notices', editor: '/admin/notices' },
    { name: 'Study Materials', path: '/materials', editor: '/admin/materials' },
    { name: 'Gallery', path: '/gallery', editor: '/admin/gallery' },
    { name: 'Admission', path: '/admission', editor: '/admin/inquiries' },
    { name: 'Contact Us', path: '/contact', editor: '/admin/messages' },
    { name: 'FAQ', path: '/faq', editor: '/admin/faq' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-en text-xl font-bold text-[#0B1D3A]">Website Pages</h2>
        <p className="text-sm text-[#102A56]/70 mt-1">
          Quick directory to preview public pages and open their content editors.
        </p>
      </div>
      <div className="rounded-2xl bg-white border border-[#102A56]/10 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#EAF6FF] text-[#0B1D3A]">
            <tr>
              <th className="font-en px-5 py-3 text-xs font-semibold">Page</th>
              <th className="font-en px-5 py-3 text-xs font-semibold">Public Route</th>
              <th className="font-en px-5 py-3 text-xs font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#102A56]/8">
            {pages.map((p) => (
              <tr key={p.path} className="hover:bg-[#F7FAFE]">
                <td className="font-en px-5 py-3.5 font-semibold text-[#0B1D3A]">{p.name}</td>
                <td className="font-mono px-5 py-3.5 text-xs text-[#102A56]/70">{p.path}</td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-3">
                  <Link
                    to={p.path}
                    className="font-en text-xs font-medium text-[#102A56]/75 hover:text-[#0B1D3A] inline-flex items-center gap-1"
                  >
                    Preview <ExternalLink className="h-3 w-3" />
                  </Link>
                  <Link
                    to={p.editor}
                    className="font-en text-xs font-semibold text-[#102A56] hover:text-[#42B9F5]"
                  >
                    Manage
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const SECTION_LABELS: Array<{ key: keyof HomepageSections; label: string }> = [
  { key: 'quickInfo', label: 'Quick Information' },
  { key: 'about', label: 'About Section' },
  { key: 'classes', label: 'Our Classes' },
  { key: 'whyChooseUs', label: 'Why Choose Us' },
  { key: 'teachers', label: 'Our Teachers Slider' },
  { key: 'notices', label: 'Latest Notices' },
  { key: 'exams', label: 'Exam Updates' },
  { key: 'gallery', label: 'Student Gallery' },
  { key: 'testimonials', label: 'Testimonials' },
  { key: 'facebook', label: 'Facebook Section' },
  { key: 'contact', label: 'Contact Section' },
];

export function HomepageSettingsPage() {
  const { showToast } = useToast();
  const { refreshSiteData } = useSite();
  const [form, setForm] = useState<HomepageConfig | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getHomepageConfig().then(setForm);
  }, []);

  if (!form) {
    return <div className="h-64 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />;
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveHomepageConfig(form);
      await refreshSiteData();
      showToast('success', 'Homepage settings saved.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save homepage settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div className="rounded-2xl bg-white border border-[#102A56]/10 p-6 space-y-4">
        <h2 className="font-en text-lg font-bold text-[#0B1D3A]">Hero Content</h2>
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Hero Headline</label>
          <input
            type="text"
            value={form.heroHeadline}
            onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">English Tagline</label>
          <input
            type="text"
            value={form.heroTagline}
            onChange={(e) => setForm({ ...form, heroTagline: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Description</label>
          <textarea
            rows={3}
            value={form.heroDescription}
            onChange={(e) => setForm({ ...form, heroDescription: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Primary Button</label>
            <input
              type="text"
              value={form.primaryButtonText}
              onChange={(e) => setForm({ ...form, primaryButtonText: e.target.value })}
              className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Secondary Button</label>
            <input
              type="text"
              value={form.secondaryButtonText}
              onChange={(e) => setForm({ ...form, secondaryButtonText: e.target.value })}
              className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <FileUploadField
          label="Hero Visual Image"
          value={form.heroImageUrl}
          onChange={(url) => setForm({ ...form, heroImageUrl: url })}
          folder="gallery"
          accept="image"
        />
      </div>

      {/* Section Visibility Toggles */}
      <div className="rounded-2xl bg-white border border-[#102A56]/10 p-6">
        <h2 className="font-en text-lg font-bold text-[#0B1D3A] mb-4">Section Visibility</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {SECTION_LABELS.map(({ key, label }) => (
            <label
              key={key}
              className="flex items-center gap-2.5 rounded-lg border border-[#102A56]/10 px-3.5 py-2.5 text-sm font-medium text-[#0B1D3A] cursor-pointer hover:bg-[#F7FAFE]"
            >
              <input
                type="checkbox"
                checked={Boolean(form.sections[key])}
                onChange={(e) =>
                  setForm({
                    ...form,
                    sections: { ...form.sections, [key]: e.target.checked },
                  })
                }
                className="h-4 w-4 accent-[#102A56]"
              />
              <span className="font-en text-xs">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Why Choose Us Editor */}
      <div className="rounded-2xl bg-white border border-[#102A56]/10 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-en text-lg font-bold text-[#0B1D3A]">Why Choose Us Items</h2>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                whyChooseUs: [...(form.whyChooseUs || []), { title: '', description: '' }],
              })
            }
            className="font-en inline-flex items-center gap-1 text-xs font-semibold text-[#102A56] hover:text-[#42B9F5] cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Add Item
          </button>
        </div>
        {(form.whyChooseUs || []).map((item, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
            <input
              type="text"
              placeholder="Title"
              value={item.title}
              onChange={(e) => {
                const next = [...form.whyChooseUs];
                next[idx] = { ...next[idx], title: e.target.value };
                setForm({ ...form, whyChooseUs: next });
              }}
              className="sm:col-span-4 rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Description"
              value={item.description}
              onChange={(e) => {
                const next = [...form.whyChooseUs];
                next[idx] = { ...next[idx], description: e.target.value };
                setForm({ ...form, whyChooseUs: next });
              }}
              className="sm:col-span-7 rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
            />
            <button
              type="button"
              aria-label="Remove item"
              onClick={() =>
                setForm({
                  ...form,
                  whyChooseUs: form.whyChooseUs.filter((_, i) => i !== idx),
                })
              }
              className="sm:col-span-1 rounded-lg p-2 text-red-700 hover:bg-red-50 cursor-pointer flex justify-center"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={saving}
        className="font-en rounded-xl bg-[#102A56] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B1D3A] disabled:opacity-60 cursor-pointer"
      >
        {saving ? 'Saving...' : 'Save Homepage Settings'}
      </button>
    </form>
  );
}

export function AboutManagementPage() {
  const { showToast } = useToast();
  const { refreshSiteData } = useSite();
  const [form, setForm] = useState<AboutContent | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getAboutContent().then(setForm);
  }, []);

  if (!form) {
    return <div className="h-64 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />;
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveAboutContent(form);
      await refreshSiteData();
      showToast('success', 'About page content saved.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save About content.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="rounded-2xl bg-white border border-[#102A56]/10 p-6 space-y-5 max-w-3xl">
      <h2 className="font-en text-lg font-bold text-[#0B1D3A]">About Page Content</h2>
      <div>
        <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Introduction</label>
        <textarea
          rows={4}
          value={form.introduction}
          onChange={(e) => setForm({ ...form, introduction: e.target.value })}
          className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Mission</label>
        <textarea
          rows={3}
          value={form.mission}
          onChange={(e) => setForm({ ...form, mission: e.target.value })}
          className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Vision</label>
        <textarea
          rows={3}
          value={form.vision}
          onChange={(e) => setForm({ ...form, vision: e.target.value })}
          className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Teaching Approach</label>
        <textarea
          rows={4}
          value={form.teachingApproach}
          onChange={(e) => setForm({ ...form, teachingApproach: e.target.value })}
          className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
        />
      </div>
      <FileUploadField
        label="Institution Photo"
        value={form.imageUrl}
        onChange={(url) => setForm({ ...form, imageUrl: url })}
        folder="about"
        accept="image"
      />
      <button
        type="submit"
        disabled={saving}
        className="font-en rounded-xl bg-[#102A56] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B1D3A] disabled:opacity-60 cursor-pointer"
      >
        {saving ? 'Saving...' : 'Save About Content'}
      </button>
    </form>
  );
}

export function WebsiteSettingsPage() {
  const { showToast } = useToast();
  const { refreshSiteData } = useSite();
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSiteSettings().then(setForm);
  }, []);

  if (!form) {
    return <div className="h-64 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />;
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteSettings(form);
      await refreshSiteData();
      showToast('success', 'Website settings updated across public pages.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="rounded-2xl bg-white border border-[#102A56]/10 p-6 space-y-5 max-w-3xl">
      <h2 className="font-en text-lg font-bold text-[#0B1D3A]">Website Settings & SEO</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Institution Name (Bengali)</label>
          <input
            type="text"
            value={form.institutionName}
            onChange={(e) => setForm({ ...form, institutionName: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">English Name</label>
          <input
            type="text"
            value={form.englishName}
            onChange={(e) => setForm({ ...form, englishName: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Phone</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">WhatsApp Number</label>
          <input
            type="text"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Email (optional)</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Facebook Page URL</label>
          <input
            type="url"
            value={form.facebookUrl}
            onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Address</label>
        <input
          type="text"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Google Maps Link</label>
        <input
          type="url"
          value={form.mapsUrl}
          onChange={(e) => setForm({ ...form, mapsUrl: e.target.value })}
          className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">Footer Description</label>
        <textarea
          rows={2}
          value={form.footerText}
          onChange={(e) => setForm({ ...form, footerText: e.target.value })}
          className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">SEO Title</label>
          <input
            type="text"
            value={form.seoTitle}
            onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#0B1D3A] mb-1">SEO Description</label>
          <input
            type="text"
            value={form.seoDescription}
            onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
            className="w-full rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <FileUploadField
        label="Institution Logo"
        value={form.logoUrl}
        onChange={(url) => setForm({ ...form, logoUrl: url })}
        folder="logo"
        accept="image"
      />

      <button
        type="submit"
        disabled={saving}
        className="font-en rounded-xl bg-[#102A56] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B1D3A] disabled:opacity-60 cursor-pointer"
      >
        {saving ? 'Saving...' : 'Save Website Settings'}
      </button>
    </form>
  );
}

export function AdminProfilePage() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [newUid, setNewUid] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');

  const load = () => {
    listAdmins().then(setAdmins).catch(() => setAdmins([]));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAddAdmin = async (e: FormEvent) => {
    e.preventDefault();
    if (!newUid.trim() || !newEmail.trim()) {
      showToast('error', 'UID and email are required.');
      return;
    }
    try {
      await addAdminByUid(newUid.trim(), newEmail.trim(), newName.trim());
      setNewUid('');
      setNewEmail('');
      setNewName('');
      showToast('success', 'Authorized admin added.');
      load();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to add admin.');
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="rounded-2xl bg-white border border-[#102A56]/10 p-6 space-y-4">
        <h2 className="font-en text-lg font-bold text-[#0B1D3A]">Signed-in Admin Profile</h2>
        <div className="text-sm space-y-1.5 text-[#102A56]/80">
          <p><span className="font-semibold text-[#0B1D3A]">Email:</span> {user?.email}</p>
          <p><span className="font-semibold text-[#0B1D3A]">UID:</span> <code className="font-mono text-xs">{user?.uid}</code></p>
          <p><span className="font-semibold text-[#0B1D3A]">Verified:</span> {user?.emailVerified ? 'Yes' : 'No'}</p>
          <p><span className="font-semibold text-[#0B1D3A]">Role:</span> Administrator</p>
        </div>
        <button
          type="button"
          onClick={() => void logout()}
          className="font-en rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
        >
          Sign Out
        </button>
      </div>

      <div className="rounded-2xl bg-white border border-[#102A56]/10 p-6 space-y-4">
        <div>
          <h3 className="font-en text-base font-bold text-[#0B1D3A]">Authorized Admin Registry</h3>
          <p className="text-xs text-[#102A56]/65 mt-1">
            Primary owner email ({ADMIN_OWNER_EMAIL}) is authorized via Firestore rules. Additional admins can be added here using their Firebase Auth UID.
          </p>
        </div>

        <form onSubmit={handleAddAdmin} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            type="text"
            placeholder="Firebase Auth UID"
            value={newUid}
            onChange={(e) => setNewUid(e.target.value)}
            className="rounded-lg border border-[#102A56]/15 px-3 py-2 text-xs"
          />
          <input
            type="email"
            placeholder="Admin email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="rounded-lg border border-[#102A56]/15 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="font-en rounded-lg bg-[#102A56] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B1D3A] cursor-pointer"
          >
            Authorize Admin
          </button>
        </form>

        {admins.length > 0 && (
          <ul className="divide-y divide-[#102A56]/8 pt-2">
            {admins.map((a) => (
              <li key={a.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                <div>
                  <p className="font-semibold text-[#0B1D3A]">{a.email}</p>
                  <p className="font-mono text-[11px] text-[#102A56]/55">{a.id}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await removeAdminByUid(a.id, a.email);
                    showToast('success', 'Admin removed.');
                    load();
                  }}
                  className="text-xs text-red-700 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
