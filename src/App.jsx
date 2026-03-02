import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Tours from './pages/Tours';
import TourDetails from './pages/TourDetails';

// import AboutUs from './pages/Aboutus';
import AboutUs from './pages/Aboutus';
import Contact from './pages/Contact';
import './index.css';
import useThemeStore from './store/themeStore';
import SnowEffect from './components/SnowEffect';
import Popup from './components/Popup';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Tour from './pages/admin/Tour';
import ManageEnquiries from './pages/admin/ManageEnquiries';
import ManageConfig from './pages/admin/ManageConfig';
import WhyChooseUs from './pages/admin/WhyChooseUs';
import HomeBanner from './pages/admin/HomeBanner';
import TourTypes from './pages/admin/TourTypes';
import CancellationPolicy from './pages/CancellationPolicy';
import FAQPage from './pages/Faq';
import Gallery from './pages/Gallery';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import ScrollToTop from './components/ScrollToTop';
import Login from './pages/Login';
import PrivateTransfer from './pages/PrivateTransfer';
import Loader from './components/Loader';
import { AnimatePresence } from 'framer-motion';
import useLoadingStore from './store/loadingStore';
import JoinOurTeam from './components/JoinOurTeam';
import Specials from './pages/Specials';
// import PrivacyPolicy from './pages/PrivacyPolicy';

// Layout component that wraps pages with Navbar and Footer
const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 mt-32">
        {children}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  const { theme } = useThemeStore();
  const { isApiLoading } = useLoadingStore();
  const [loading, setLoading] = React.useState(window.location.pathname === '/');

  // Initial loading based on window load event and API state
  React.useEffect(() => {
    if (window.location.pathname !== '/') {
      setLoading(false);
      return;
    }
    let windowLoaded = false;

    const handleLoad = () => {
      windowLoaded = true;
      checkLoading();
    };

    const checkLoading = () => {
      // Don't hide if window hasn't loaded OR if APIs are still fetching
      if (!windowLoaded || isApiLoading) return;

      // Ensure loader stays for at least 2 seconds for aesthetic feel
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    };

    // Watch isApiLoading changes to hide loader
    if (!isApiLoading && windowLoaded) {
      checkLoading();
    }

    if (document.readyState === 'complete') {
      windowLoaded = true;
      checkLoading();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, [isApiLoading]);

  return (
    <div className={`min-h-screen transition-colors duration-500 theme-${theme}`}>
      <Router>
        <AnimatePresence>
          {loading && <Loader key="global-loader" />}
        </AnimatePresence>
        <Popup />
        {theme === 'winter' && <SnowEffect />}
        <ScrollToTop />
        <AppContent setLoading={setLoading} />
      </Router>
    </div>
  );
}

// Sub-component to handle route changes
const AppContent = ({ setLoading }) => {
  const location = useLocation();

  React.useEffect(() => {
    if (location.pathname === '/') {
      setLoading(true);
      const timer = setTimeout(() => {
        setLoading(false);
      }, 1000); // 1 second loader for route transitions
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, [location.pathname, setLoading]);

  return (
    <Routes>
      {/* All routes with the main layout */}
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/tours"
        element={
          <Layout>
            <Tours />
          </Layout>
        }
      />
      <Route
        path="/tours/shared"
        element={
          <Layout>
            <Tours defaultCategory="Shared Tours" />
          </Layout>
        }
      />
      <Route
        path="/tours/:id"
        element={
          <Layout>
            <TourDetails />
          </Layout>
        }
      />
      <Route
        path="/private-transfer"
        element={
          <Layout>
            <PrivateTransfer />
          </Layout>
        }
      />
      <Route
        path="/private-transfer/:slug"
        element={
          <Layout>
            <PrivateTransfer />
          </Layout>
        }
      />
      <Route
        path="/about"
        element={
          <Layout>
            <AboutUs />
          </Layout>
        }
      />
      <Route
        path="/join-our-team"
        element={
          <Layout>
            <JoinOurTeam />
          </Layout>
        }
      />
      <Route
        path="/why-choose-us"
        element={
          <Layout>
            <WhyChooseUs />
          </Layout>
        }
      />
      <Route
        path="/cancellation-policy"
        element={
          <Layout>
            <CancellationPolicy />
          </Layout>
        }
      />
      <Route
        path="/contact"
        element={
          <Layout>
            <Contact />
          </Layout>
        }
      />
      <Route
        path="/gallery"
        element={
          <Layout>
            <Gallery />
          </Layout>
        }
      />
      <Route
        path="/faq"
        element={
          <Layout>
            <FAQPage />
          </Layout>
        }
      />

      <Route
        path="/specials"
        element={
          <Layout>
            <Specials />
          </Layout>
        }
      />
      <Route
        path="/terms-and-conditions"
        element={
          <Layout>
            <TermsAndConditions />
          </Layout>
        }
      />
      <Route
        path="/privacy-policy"
        element={
          <Layout>
            <PrivacyPolicy />
          </Layout>
        }
      />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="tour" element={<Tour />} />
        <Route path="enquiries" element={<ManageEnquiries />} />
        <Route path="tour-types" element={<TourTypes />} />
        <Route path="home-banner" element={<HomeBanner />} />
        <Route path="config" element={<ManageConfig />} />
      </Route>

      <Route path="/login" element={<Login />} />

      {/* Catch-all redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
