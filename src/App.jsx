import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Servizi from './pages/Servizi';
import Metodo from './pages/Metodo';
import ChiSiamo from './pages/ChiSiamo';
import Risorse from './pages/Risorse';
import Contatti from './pages/Contatti';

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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
