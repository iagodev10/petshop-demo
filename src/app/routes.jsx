import { Routes, Route } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { LayoutFoco } from '../components/layout/LayoutFoco';
import { PaginaNaoEncontrada } from '../components/layout/PaginaNaoEncontrada';
import { HomePage } from '../features/home/HomePage';
import { MeusPetsPage } from '../features/pets/MeusPetsPage';
import { CadastroPetPage } from '../features/pets/CadastroPetPage';
import { EditarPetPage } from '../features/pets/EditarPetPage';
import { PetCadastradoPage } from '../features/pets/PetCadastradoPage';
import { EscolherPetPage } from '../features/agenda/EscolherPetPage';
import { EscolherServicosPage } from '../features/agenda/EscolherServicosPage';
import { EscolherHorarioPage } from '../features/agenda/EscolherHorarioPage';
import { RevisarAgendamentoPage } from '../features/agenda/RevisarAgendamentoPage';
import { AgendamentoConfirmadoPage } from '../features/agenda/AgendamentoConfirmadoPage';
import { MeusAgendamentosPage } from '../features/agenda/MeusAgendamentosPage';
import { PlanosPage } from '../features/planos/PlanosPage';
import { AssinarPlanoPage } from '../features/planos/AssinarPlanoPage';
import { AssinaturaAtivaPage } from '../features/planos/AssinaturaAtivaPage';
import { LembretesPage } from '../features/lembretes/LembretesPage';
import { PreviaMensagemPage } from '../features/lembretes/PreviaMensagemPage';
import { CatalogoPage } from '../features/catalogo/CatalogoPage';
import { DetalheProdutoPage } from '../features/catalogo/DetalheProdutoPage';
import { MeuPedidoPage } from '../features/catalogo/MeuPedidoPage';
import { PedidoEnviadoPage } from '../features/catalogo/PedidoEnviadoPage';
import { GaleriaPage } from '../features/galeria/GaleriaPage';
import { LayoutAdmin } from '../features/admin/LayoutAdmin';
import { PainelDonoPage } from '../features/admin/PainelDonoPage';
import { AgendaDiaPage } from '../features/admin/AgendaDiaPage';

export function AppRoutes() {
  return (
    <Routes>
      {/* Layout normal: header, barra inferior e rodapé */}
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="pets" element={<MeusPetsPage />} />
        <Route path="agendamentos" element={<MeusAgendamentosPage />} />
        <Route path="planos" element={<PlanosPage />} />
        <Route path="catalogo" element={<CatalogoPage />} />
        <Route path="galeria" element={<GaleriaPage />} />
        <Route path="*" element={<PaginaNaoEncontrada />} />
      </Route>

      {/* Layout de foco: formulários e fluxos, sem menu nem rodapé */}
      <Route element={<LayoutFoco />}>
        <Route path="agenda" element={<EscolherPetPage />} />
        <Route path="agenda/servicos" element={<EscolherServicosPage />} />
        <Route path="agenda/horario" element={<EscolherHorarioPage />} />
        <Route path="agenda/revisao" element={<RevisarAgendamentoPage />} />
        <Route path="agenda/confirmado/:id" element={<AgendamentoConfirmadoPage />} />
        <Route path="pets/novo" element={<CadastroPetPage />} />
        <Route path="pets/:id/editar" element={<EditarPetPage />} />
        <Route path="pets/:id/cadastrado" element={<PetCadastradoPage />} />
        <Route path="planos/assinar" element={<AssinarPlanoPage />} />
        <Route path="assinatura" element={<AssinaturaAtivaPage />} />
        <Route path="assinatura/:id" element={<AssinaturaAtivaPage />} />
        <Route path="lembretes" element={<LembretesPage />} />
        <Route path="lembretes/:petId/previa" element={<PreviaMensagemPage />} />
        <Route path="catalogo/:id" element={<DetalheProdutoPage />} />
        <Route path="pedido" element={<MeuPedidoPage />} />
        <Route path="pedido/enviado" element={<PedidoEnviadoPage />} />
      </Route>

      {/* Área do dono: rota oculta (acessível apenas digitando a URL) */}
      <Route path="admin" element={<LayoutAdmin />}>
        <Route index element={<PainelDonoPage />} />
        <Route path="agenda" element={<AgendaDiaPage />} />
      </Route>
    </Routes>
  );
}