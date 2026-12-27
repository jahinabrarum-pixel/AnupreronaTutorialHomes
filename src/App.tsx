import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastProvider } from './components/Toast';
import { AuthProvider } from './firebase/auth';
import { SiteProvider } from './firebase/useSite';
import { PublicLayout } from './components/PublicLayout';
import { AdminLayout } from './components/admin/AdminLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ClassesPage } from './pages/ClassesPage';
import { TeachersPage } from './pages/TeachersPage';
import { RoutinePage } from './pages/RoutinePage';
import { ResultsPage } from './pages/ResultsPage';
import { NoticesPage } from './pages/NoticesPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { GalleryPage } from './pages/GalleryPage';
import { AdmissionPage } from './pages/AdmissionPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { DashboardOverview } from './pages/admin/DashboardOverview';
import {
  AboutManagementPage,
  AdminProfilePage,
  HomepageSettingsPage,
  WebsitePagesOverview,
  WebsiteSettingsPage,
} from './pages/admin/SingletonEditors';
import {
  AdminClassesPage,
  AdminExamsPage,
  AdminFaqPage,
  AdminGalleryPage,
  AdminMaterialsPage,
  AdminNoticesPage,
  AdminResultsPage,
  AdminRoutinePage,
  AdminTeachersPage,
  AdminTestimonialsPage,
} from './pages/admin/AdminCollectionsPage';
import {
  AdmissionInquiriesPage,
  ContactMessagesPage,
} from './pages/admin/PrivateInboxPages';

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <SiteProvider>
          <ToastProvider>
            <BrowserRouter>
              <Routes>
                {/* Admin Auth & Protected Dashboard Routes */}
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route
                  path="/admin"
                  element={
                    <AdminLayout title="Dashboard Overview">
                      <DashboardOverview />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/pages"
                  element={
                    <AdminLayout title="Website Pages">
                      <WebsitePagesOverview />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/homepage"
                  element={
                    <AdminLayout title="Homepage Settings">
                      <HomepageSettingsPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/about"
                  element={
                    <AdminLayout title="About Management">
                      <AboutManagementPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/classes"
                  element={
                    <AdminLayout title="Class Management">
                      <AdminClassesPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/teachers"
                  element={
                    <AdminLayout title="Teacher Management">
                      <AdminTeachersPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/routine"
                  element={
                    <AdminLayout title="Routine Management">
                      <AdminRoutinePage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/exams"
                  element={
                    <AdminLayout title="Exam Management">
                      <AdminExamsPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/results"
                  element={
                    <AdminLayout title="Results Management">
                      <AdminResultsPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/notices"
                  element={
                    <AdminLayout title="Notice Management">
                      <AdminNoticesPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/materials"
                  element={
                    <AdminLayout title="Study Materials">
                      <AdminMaterialsPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/gallery"
                  element={
                    <AdminLayout title="Gallery Management">
                      <AdminGalleryPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/testimonials"
                  element={
                    <AdminLayout title="Testimonials">
                      <AdminTestimonialsPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/inquiries"
                  element={
                    <AdminLayout title="Admission Inquiries">
                      <AdmissionInquiriesPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/messages"
                  element={
                    <AdminLayout title="Contact Messages">
                      <ContactMessagesPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/faq"
                  element={
                    <AdminLayout title="FAQ Management">
                      <AdminFaqPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/settings"
                  element={
                    <AdminLayout title="Website Settings">
                      <WebsiteSettingsPage />
                    </AdminLayout>
                  }
                />
                <Route
                  path="/admin/profile"
                  element={
                    <AdminLayout title="Admin Profile">
                      <AdminProfilePage />
                    </AdminLayout>
                  }
                />

                {/* Public Website Routes */}
                <Route
                  path="/"
                  element={
                    <PublicLayout>
                      <HomePage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/about"
                  element={
                    <PublicLayout>
                      <AboutPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/classes"
                  element={
                    <PublicLayout>
                      <ClassesPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/teachers"
                  element={
                    <PublicLayout>
                      <TeachersPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/routine"
                  element={
                    <PublicLayout>
                      <RoutinePage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/results"
                  element={
                    <PublicLayout>
                      <ResultsPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/notices"
                  element={
                    <PublicLayout>
                      <NoticesPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/materials"
                  element={
                    <PublicLayout>
                      <MaterialsPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/gallery"
                  element={
                    <PublicLayout>
                      <GalleryPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/admission"
                  element={
                    <PublicLayout>
                      <AdmissionPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <PublicLayout>
                      <ContactPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/faq"
                  element={
                    <PublicLayout>
                      <FaqPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="*"
                  element={
                    <PublicLayout>
                      <NotFoundPage />
                    </PublicLayout>
                  }
                />
              </Routes>
            </BrowserRouter>
          </ToastProvider>
        </SiteProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
