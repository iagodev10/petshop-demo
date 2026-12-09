import { petsMock } from './mock/pets.mock';
import { petsApi } from './api/pets.api';
import { agendamentosMock } from './mock/agendamentos.mock';
import { agendamentosApi } from './api/agendamentos.api';
import { assinaturasMock } from './mock/assinaturas.mock';
import { assinaturasApi } from './api/assinaturas.api';

// VITE_USE_MOCK=true  -> dados de mentira (demo)
// VITE_USE_MOCK=false -> API real (quando o back-end existir)
const usarMock = import.meta.env.VITE_USE_MOCK === 'true';

export const petsService = usarMock ? petsMock : petsApi;
export const agendamentosService = usarMock ? agendamentosMock : agendamentosApi;
export const assinaturasService = usarMock ? assinaturasMock : assinaturasApi;