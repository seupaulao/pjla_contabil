import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';

import ConfirmDialog from '../../components/ConfirmDialog';
import { FloatingActionButton } from '../../components/FloatingActionButton';
import ListTable from '../../components/ListTable';
import { arrowBackOutline, closeOutline, copyOutline } from 'ionicons/icons';
import planoContasService from '../../services/planoContasService';
import useEmpresas from '../../hooks/useEmpresas';

const EmpresaIndex: React.FC = () => {
  const history = useHistory();
  const location = useLocation<{ message?: string; type?: 'success' | 'error' }>();
  const { data, loading, error, remove, load } = useEmpresas();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [target, setTarget] = useState<any>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiados, setCopiados] = useState<Set<string | number>>(new Set());

  useEffect(() => {
    if (location.state?.message) {
      if (location.state.type === 'error') {
        setErrorMessage(location.state.message);
      } else {
        setSuccessMessage(location.state.message);
      }
      history.replace({ pathname: location.pathname, search: location.search, state: {} });
    }
  }, [history, location]);

  const onEdit = (it: any) => history.push(`/empresa/${it.id}/edit`);
  const onDetail = (it: any) => history.push(`/empresa/${it.id}`);
  const onDelete = (it: any) => { setTarget(it); setConfirmOpen(true); };

  const doDelete = async () => {
    if (!target) return;
    try {
      await remove(target.id);
      setSuccessMessage('Empresa excluida com sucesso');
      setErrorMessage('');
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao excluir empresa');
      setSuccessMessage('');
    } finally {
      setConfirmOpen(false);
      setTarget(null);
    }
  };

  const handleCopyPlano = async (item: any) => {
    try {
      await planoContasService.copyPlanoReferencial(item.id);
      setCopiados(prev => new Set(prev).add(item.id));
      setSuccessMessage('Plano referencial copiado com sucesso');
      setErrorMessage('');
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao copiar plano referencial');
      setSuccessMessage('');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton fill="clear" onClick={() => history.push('/home')}>
              <IonIcon slot="icon-only" icon={arrowBackOutline} />
            </IonButton>
          </IonButtons>
          <IonTitle>Empresas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {successMessage && (
          <div style={{ marginBottom: 16, padding: '8px 12px', backgroundColor: '#d4edda', color: '#155724', borderRadius: 8, border: '1px solid #c3e6cb', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>{successMessage}</span>
            <IonButton fill="clear" size="small" onClick={() => setSuccessMessage('')} style={{ margin: 0, minHeight: 0, height: 24 }}>
              <IonIcon icon={closeOutline} />
            </IonButton>
          </div>
        )}
        {errorMessage && (
          <div style={{ marginBottom: 16, padding: '8px 12px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: 8, border: '1px solid #f5c6cb', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>{errorMessage}</span>
            <IonButton fill="clear" size="small" onClick={() => setErrorMessage('')} style={{ margin: 0, minHeight: 0, height: 24 }}>
              <IonIcon icon={closeOutline} />
            </IonButton>
          </div>
        )}
        {loading && <div>Carregando...</div>}
        {error && <div>Erro ao carregar empresas</div>}
        <ListTable
          items={data}
          onEdit={onEdit}
          onDelete={onDelete}
          onDetail={onDetail}
          emptyMessage="Não há empresas cadastradas"
          extraActions={[
            {
              icon: copyOutline,
              onClick: (item: any) => handleCopyPlano(item),
              hidden: (item: any) => copiados.has(item.id),
              title: 'Copiar Plano Referencial',
            },
          ]}
        />
        <FloatingActionButton onClick={() => history.push('/empresa/new')} />
        <ConfirmDialog isOpen={confirmOpen} onCancel={() => setConfirmOpen(false)} onConfirm={doDelete} message={`Deseja realmente excluir ${target?.nome || ''}?`} />
      </IonContent>
    </IonPage>
  );
};

export default EmpresaIndex;
