import { useCallback, useEffect, useState } from 'react';
import planoContasReferencialService from '../services/planoContasReferencialService';

export function usePlanoContasReferencial() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await planoContasReferencialService.list();
      setData(res || []);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const create = async (payload: any) => {
    const res = await planoContasReferencialService.create(payload);
    await load();
    return res;
  };

  const update = async (id: string | number, payload: any) => {
    const res = await planoContasReferencialService.update(id, payload);
    await load();
    return res;
  };

  const remove = async (id: string | number) => {
    const res = await planoContasReferencialService.remove(id);
    await load();
    return res;
  };

  return { data, loading, error, load, create, update, remove };
}

export default usePlanoContasReferencial;
