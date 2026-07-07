import api from './api';

const base = '/api/plano_contas';

export const planoContasService = {
  list: () => api.get(base),
  listByEmpresa: (empresaId: string | number) => api.get(`/api/empresa/${empresaId}/plano_contas`),
  get: (id: string | number) => api.get(`${base}/${id}`),
  create: (payload: any) => api.post(base, payload),
  update: (id: string | number, payload: any) => api.put(`${base}/${id}`, payload),
  remove: (id: string | number) => api.del(`${base}/${id}`),
  copyPlanoReferencial: (empresaId: string | number) => api.post(`/api/empresa/${empresaId}/copy_plano_contas_referencial`),
};

export default planoContasService;
