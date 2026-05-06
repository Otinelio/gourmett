import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import MenuPage from './pages/MenuPage';
import AdminPage from './pages/AdminPage';
import CuisinePage from './pages/CuisinePage';

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const isAdmin = location.pathname.startsWith('/admin');
  const isCuisine = location.pathname.startsWith('/cuisine');
  const isScan = location.pathname === '/menu/scan';
  const hideChrome = isAdmin || isCuisine;

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <>
      {!hideChrome && !isScan && <Navbar />}
      {isScan && (
        <div className="scan-simple-header">
          <h1 className="scan-brand">Le Gourmet</h1>
        </div>
      )}
      <main key={location.pathname} className={`page-enter ${isScan ? 'scan-mode-active' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/menu" element={<MenuPage scanMode={false} />} />
          <Route path="/menu/scan" element={<MenuPage scanMode={true} />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/cuisine" element={<CuisinePage />} />
        </Routes>
      </main>
      {!hideChrome && !isScan && <Footer />}
    </>
  );
}

export default App;
