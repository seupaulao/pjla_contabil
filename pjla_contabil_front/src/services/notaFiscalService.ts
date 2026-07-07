import api from './api';
import { formatDateForServer } from '../utils/date';

const base = '/api/nota_fiscal';

const normalizePayload = (payload: any) => ({
  ...payload,
  dataEmissao: payload.dataEmissao
    ? formatDateForServer(payload.dataEmissao) || payload.dataEmissao
    : null,
});

export const notaFiscalService = {
  list: () => api.get(base),
  listByEmpresa: (empresaId: string | number) => api.get(`/api/empresa/${empresaId}/nota_fiscal`),
  listByTomador: (tomadorId: string | number) => api.get(`/api/tomador/${tomadorId}/nota_fiscal`),
  listByEmpresaTomador: (empresaId: string | number, tomadorId: string | number) =>
    api.get(`/api/empresa/${empresaId}/tomador/${tomadorId}/nota_fiscal`),
  get: (id: string | number) => api.get(`${base}/${id}`),
  create: (payload: any) => api.post(base, normalizePayload(payload)),
  update: (id: string | number, payload: any) => api.put(`${base}/${id}`, normalizePayload(payload)),
  remove: (id: string | number) => api.del(`${base}/${id}`),
  generateXml: (id: string | number) => api.post(`${base}/${id}/generate_xml`),
  assinar: (id: string | number) => api.post(`${base}/${id}/assinar`),
};

export default notaFiscalService;
