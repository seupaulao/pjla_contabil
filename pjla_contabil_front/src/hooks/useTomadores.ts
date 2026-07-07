import { useCallback, useEffect, useState } from 'react';
import tomadorService from '../services/tomadorService';

export function useTomadores() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await tomadorService.list();
      setData(res || []);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const create = async (payload: any) => {
    const res = await tomadorService.create(payload);
    await load();
    return res;
  };

  const update = async (id: string | number, payload: any) => {
    const res = await tomadorService.update(id, payload);
    await load();
    return res;
  };

  const remove = async (id: string | number) => {
    const res = await tomadorService.remove(id);
    await load();
    return res;
  };

  return { data, loading, error, load, create, update, remove };
}

export default useTomadores;
