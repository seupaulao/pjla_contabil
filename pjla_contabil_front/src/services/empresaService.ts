import api from './api';
import { formatDateForServer } from '../utils/date';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';
const base = `${API_BASE}/api/empresa`;

type EmpresaPayload = {
  cnpj: string;
  nome: string;
  uf: string;
  municipio: string;
  dataInicio: string;
  dataFim?: string | null;
};

type EmpresaServerPayload = Omit<EmpresaPayload, 'dataInicio' | 'dataFim'> & {
  dataInicio: string;
  dataFim?: string | null;
};

const normalizePayload = (payload: EmpresaPayload): EmpresaServerPayload => ({
  ...payload,
  dataInicio: formatDateForServer(payload.dataInicio) || payload.dataInicio,
  dataFim: formatDateForServer(payload.dataFim) || payload.dataFim || null,
});

export const empresaService = {
  list: () => {
    console.log('Fetching empresas from', base);
    return api.get(base);
  },
  get: (id: string | number) => api.get(`${base}/${id}`),
  create: (payload: EmpresaPayload) => api.post(base, normalizePayload(payload)),
  update: (id: string | number, payload: EmpresaPayload) => api.put(`${base}/${id}`, normalizePayload(payload)),
  remove: (id: string | number) => api.del(`${base}/${id}`),
};

export default empresaService;
