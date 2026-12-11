import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import ComponentsLibrary from './pages/ComponentsLibrary';
import ComponentDetails from './pages/ComponentDetails';
import Experiments from './pages/Experiments';
import ExperimentDetails from './pages/ExperimentDetails';
import CodingLessons from './pages/CodingLessons';
import Quiz from './pages/Quiz';
import Progress from './pages/Progress';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/components" element={<ComponentsLibrary />} />
          <Route path="/components/:componentId" element={<ComponentDetails />} />
          <Route path="/experiments" element={<Experiments />} />
          <Route path="/experiments/:experimentId" element={<ExperimentDetails />} />
          <Route path="/lessons" element={<CodingLessons />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
