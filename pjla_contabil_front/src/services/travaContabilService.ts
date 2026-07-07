import api from './api';

const base = '/api/trava_contabil';

export const travaContabilService = {
  list: (empresaId: string | number) => api.get(`/api/empresa/${empresaId}/trava_contabil`),
  get: (id: string | number) => api.get(`${base}/${id}`),
  create: (payload: any) => api.post(base, payload),
  update: (id: string | number, payload: any) => api.put(`${base}/${id}`, payload),
  remove: (id: string | number) => api.del(`${base}/${id}`),
  isNovoExercicio: (empresaId: string | number) => api.get(`/api/empresa/${empresaId}/trava_contabil/is_novo_exercicio`),
  status: (empresaId: string | number) => api.get(`/api/empresa/${empresaId}/trava_contabil/status`),
  newExercicioAutomatico: (empresaId: string | number) => api.post(`/api/empresa/${empresaId}/trava_contabil/new_exercicio_automatico`),
};

export default travaContabilService;
