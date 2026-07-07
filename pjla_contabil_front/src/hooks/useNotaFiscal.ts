import { useCallback, useEffect, useState } from 'react';
import notaFiscalService from '../services/notaFiscalService';

export function useNotaFiscal(empresaId?: string | number | null) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const load = useCallback(async () => {
    if (!empresaId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await notaFiscalService.listByEmpresa(empresaId);
      setData(res || []);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [empresaId]);

  useEffect(() => { load(); }, [load]);

  const create = async (payload: any) => {
    const res = await notaFiscalService.create(payload);
    await load();
    return res;
  };

  const update = async (id: string | number, payload: any) => {
    const res = await notaFiscalService.update(id, payload);
    await load();
    return res;
  };

  const remove = async (id: string | number) => {
    const res = await notaFiscalService.remove(id);
    await load();
    return res;
  };

  return { data, loading, error, load, create, update, remove };
}

export default useNotaFiscal;
