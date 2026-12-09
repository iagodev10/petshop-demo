import { petsMock } from './mock/pets.mock';
import { petsApi } from './api/pets.api';

// VITE_USE_MOCK=true  -> dados de mentira (demo)
// VITE_USE_MOCK=false -> API real (quando o back-end existir)
const usarMock = import.meta.env.VITE_USE_MOCK === 'true';

export const petsService = usarMock ? petsMock : petsApi;