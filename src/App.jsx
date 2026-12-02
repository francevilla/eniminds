import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Servizi from './pages/Servizi';
import Metodo from './pages/Metodo';
import ChiSiamo from './pages/ChiSiamo';
import Risorse from './pages/Risorse';
import Contatti from './pages/Contatti';
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="servizi" element={<Servizi />} />
          <Route path="metodo" element={<Metodo />} />
          <Route path="chi-siamo" element={<ChiSiamo />} />
          <Route path="risorse" element={<Risorse />} />
          <Route path="contatti" element={<Contatti />} />
          <Route path="blog" element={<Suspense fallback={<p className="wrap section">Caricamento…</p>}><Blog /></Suspense>} />
          <Route path="blog/:slug" element={<Suspense fallback={<p className="wrap section">Caricamento…</p>}><BlogPost /></Suspense>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
