import { petsMock } from './mock/pets.mock';
import { petsApi } from './api/pets.api';
import { agendamentosMock } from './mock/agendamentos.mock';
import { agendamentosApi } from './api/agendamentos.api';
import { assinaturasMock } from './mock/assinaturas.mock';
import { assinaturasApi } from './api/assinaturas.api';
import { produtosMock } from './mock/produtos.mock';
import { produtosApi } from './api/produtos.api';
import { galeriaMock } from './mock/galeria.mock';
import { galeriaApi } from './api/galeria.api';
import { adminMock } from './mock/admin.mock';
import { adminApi } from './api/admin.api';
import { tutorMock } from './mock/tutor.mock';
import { tutorApi } from './api/tutor.api';

// VITE_USE_MOCK=true (ou sem VITE_API_URL) -> dados locais (demo)
// VITE_USE_MOCK=false com VITE_API_URL     -> API real
const usarMock =
  import.meta.env.VITE_USE_MOCK === 'true' ||
  (import.meta.env.VITE_USE_MOCK !== 'false' && !import.meta.env.VITE_API_URL);

export const petsService = usarMock ? petsMock : petsApi;
export const agendamentosService = usarMock ? agendamentosMock : agendamentosApi;
export const assinaturasService = usarMock ? assinaturasMock : assinaturasApi;
export const produtosService = usarMock ? produtosMock : produtosApi;
export const galeriaService = usarMock ? galeriaMock : galeriaApi;
export const adminService = usarMock ? adminMock : adminApi;
export const tutorService = usarMock ? tutorMock : tutorApi;