import { useCallback, useEffect, useState } from 'react';
import planoContasService from '../services/planoContasService';

export function usePlanoContas(empresaId?: string | number | null) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const load = useCallback(async () => {
    if (!empresaId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await planoContasService.listByEmpresa(empresaId);
      setData(res || []);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [empresaId]);

  useEffect(() => { load(); }, [load]);

  const create = async (payload: any) => {
    const res = await planoContasService.create(payload);
    await load();
    return res;
  };

  const update = async (id: string | number, payload: any) => {
    const res = await planoContasService.update(id, payload);
    await load();
    return res;
  };

  const remove = async (id: string | number) => {
    const res = await planoContasService.remove(id);
    await load();
    return res;
  };

  return { data, loading, error, load, create, update, remove };
}

export default usePlanoContas;
