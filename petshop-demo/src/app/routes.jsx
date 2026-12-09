import { Routes, Route } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { LayoutFoco } from '../components/layout/LayoutFoco';
import { HomePage } from '../features/home/HomePage';
import { MeusPetsPage } from '../features/pets/MeusPetsPage';
import { CadastroPetPage } from '../features/pets/CadastroPetPage';
import { PetCadastradoPage } from '../features/pets/PetCadastradoPage';


// Páginas provisórias: serão substituídas nas próximas telas
const Provisoria = ({ titulo }) => (
  <div>
    <h1>{titulo}</h1>
    <p>Em construção.</p>
  </div>
);

export function AppRoutes() {
  return (
    <Routes>
      {/* Layout normal: header, barra inferior e rodapé */}
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="agenda" element={<Provisoria titulo="Agenda" />} />
        <Route path="pets" element={<MeusPetsPage />} />
        <Route path="planos" element={<Provisoria titulo="Planos mensais" />} />
        <Route path="catalogo" element={<Provisoria titulo="Catálogo" />} />
        <Route path="galeria" element={<Provisoria titulo="Galeria" />} />
        <Route path="*" element={<Provisoria titulo="Página não encontrada" />} />
      </Route>

      {/* Layout de foco: formulários e fluxos, sem menu nem rodapé */}
      <Route element={<LayoutFoco />}>
        <Route path="pets/novo" element={<CadastroPetPage />} />
        <Route path="pets/:id/cadastrado" element={<PetCadastradoPage />} />
      </Route>
    </Routes>
  );
}