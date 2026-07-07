import api from './api';

const base = '/api/tomador';

export const tomadorService = {
  list: () => api.get(base),
  get: (id: string | number) => api.get(`${base}/${id}`),
  create: (payload: any) => api.post(base, payload),
  update: (id: string | number, payload: any) => api.put(`${base}/${id}`, payload),
  remove: (id: string | number) => api.del(`${base}/${id}`),
};

export default tomadorService;
