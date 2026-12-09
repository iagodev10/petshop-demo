import { Routes, Route } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { loja } from '../config/loja';
import { HomePage } from '../features/home/HomePage';
import { MeusPetsPage } from '../features/pets/MeusPetsPage';


// Páginas provisórias: serão substituídas nos próximos passos
const Provisoria = ({ titulo }) => (
  <div>
    <h1>{titulo}</h1>
    <p>Em construção.</p>
  </div>
);

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage/>} />
        <Route path="agenda" element={<Provisoria titulo="Agenda" />} />
        <Route path="pets" element={<MeusPetsPage />} />
        <Route path="planos" element={<Provisoria titulo="Planos mensais" />} />
        <Route path="catalogo" element={<Provisoria titulo="Catálogo" />} />
        <Route path="galeria" element={<Provisoria titulo="Galeria" />} />
        <Route path="*" element={<Provisoria titulo="Página não encontrada" />} />
      </Route>
    </Routes>
  );
}