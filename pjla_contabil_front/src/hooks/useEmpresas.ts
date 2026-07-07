import { useCallback, useEffect, useState } from 'react';

import empresaService from '../services/empresaService';

type Empresa = {
  id?: string | number;
  cnpj: string;
  nome: string;
  uf: string;
  municipio: string;
  dataInicio: string;
  dataFim?: string | null;
};

export function useEmpresas() {
  const [data, setData] = useState<Empresa[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('Loading empresas...');
      const res = await empresaService.list();
      setData(res || []);
    } catch (e) {
      setError(e);
      console.error('Error loading empresas:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const create = async (payload: any) => {
    const res = await empresaService.create(payload);
    await load();
    return res;
  };

  const update = async (id: string | number, payload: any) => {
    const res = await empresaService.update(id, payload);
    await load();
    return res;
  };

  const remove = async (id: string | number) => {
    const res = await empresaService.remove(id);
    await load();
    return res;
  };

  return { data, loading, error, load, create, update, remove };
}

export default useEmpresas;
