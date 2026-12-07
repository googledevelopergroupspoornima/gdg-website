import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ScrollToTop } from './components/ScrollToTop';
import { CommandPalette } from './components/CommandPalette';
import { ScrollReveal } from './components/ScrollReveal';
import { CustomCursor } from './components/CustomCursor';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import TeamPage from './pages/TeamPage';
import OrganizersPage from './pages/OrganizersPage';
import OrganizerProfilePage from './pages/OrganizerProfilePage';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
// Admin code is split into separate chunks that only load when /admin is
// visited (it stays fail-closed behind AdminLogin — see AdminLayout).
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./admin/AdminDashboard'));
const AdminTeam = lazy(() => import('./admin/AdminTeam'));
const AdminEvents = lazy(() => import('./admin/AdminEvents'));
const AdminGallery = lazy(() => import('./admin/AdminGallery'));
const AdminBlog = lazy(() => import('./admin/AdminBlog'));
const AdminContacts = lazy(() => import('./admin/AdminContacts'));
const AdminSettings = lazy(() => import('./admin/AdminSettings'));

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CustomCursor />
      <Suspense
        fallback={<div style={{ padding: '4rem 2rem', textAlign: 'center' }}>Loading…</div>}
      >
        <Routes>
        {/* Public routes */}
        <Route
          path="/*"
          element={
            <div className="min-h-screen flex flex-col">
              <ScrollReveal />
              <Navbar />
              <main className="flex-1 page-enter">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/events/:slug" element={<EventDetailPage />} />
                  <Route path="/team" element={<TeamPage />} />
                  <Route path="/organizers" element={<OrganizersPage />} />
                  <Route path="/organizers/:slug" element={<OrganizerProfilePage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:slug" element={<BlogDetailPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>
              <Footer />
              <BackToTop />
              <CommandPalette />
            </div>
          }
        />

        {/* Admin routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="team" element={<AdminTeam />} />
          <Route path="events" element={<AdminEvents />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="blog" element={<AdminBlog />} />
          <Route path="contacts" element={<AdminContacts />} />
          <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
