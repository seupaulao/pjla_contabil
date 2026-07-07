import { useCallback, useEffect, useState } from 'react';
import travaContabilService from '../services/travaContabilService';

export function useTravaContabil(empresaId?: string | number | null) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const load = useCallback(async () => {
    if (!empresaId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await travaContabilService.list(empresaId);
      setData(res || []);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [empresaId]);

  useEffect(() => { load(); }, [load]);

  const create = async (payload: any) => {
    const res = await travaContabilService.create(payload);
    await load();
    return res;
  };

  const update = async (id: string | number, payload: any) => {
    const res = await travaContabilService.update(id, payload);
    await load();
    return res;
  };

  const remove = async (id: string | number) => {
    const res = await travaContabilService.remove(id);
    await load();
    return res;
  };

  return { data, loading, error, load, create, update, remove };
}

export default useTravaContabil;
