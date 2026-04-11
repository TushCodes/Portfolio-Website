import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { fetchProjects } from './store/slices/projectsSlice';
import { fetchSkills } from './store/slices/skillsSlice';
import { checkAuth } from './store/slices/authSlice';

// Portfolio sections
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Admin pages
import AdminLogin from './pages/admin/Login';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminContacts from './pages/admin/Contacts';
import AdminProjects from './pages/admin/Projects';
import AdminSkills from './pages/admin/Skills';

/**
 * Portfolio page — all sections on one scrollable page
 */
function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Load portfolio data on startup
    dispatch(fetchProjects());
    dispatch(fetchSkills());
    // Try to restore admin session from the refresh token cookie
    dispatch(checkAuth());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        {/* ── Public portfolio ──────────────────────────────────────────── */}
        <Route path="/" element={<PortfolioPage />} />

        {/* ── Admin auth ────────────────────────────────────────────────── */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ── Protected admin dashboard (layout wraps all sub-pages) ─────── */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* /admin → redirect to /admin/dashboard */}
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="contacts"  element={<AdminContacts />}  />
          <Route path="projects"  element={<AdminProjects />}  />
          <Route path="skills"    element={<AdminSkills />}    />
        </Route>

        {/* ── Catch-all → home ─────────────────────────────────────────── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
