import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';

import ConfirmDialog from '../../components/ConfirmDialog';
import { FloatingActionButton } from '../../components/FloatingActionButton';
import ListTable from '../../components/ListTable';
import { arrowBackOutline } from 'ionicons/icons';
import useTomadores from '../../hooks/useTomadores';

const TomadorIndex: React.FC = () => {
  const history = useHistory();
  const location = useLocation<{ message?: string; type?: 'success' | 'error' }>();
  const { data, loading, error, remove } = useTomadores();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [target, setTarget] = useState<any>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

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

  const onEdit = (it: any) => history.push(`/tomador/${it.id}/edit`);
  const onDetail = (it: any) => history.push(`/tomador/${it.id}`);
  const onDelete = (it: any) => { setTarget(it); setConfirmOpen(true); };

  const doDelete = async () => {
    if (!target) return;
    try {
      await remove(target.id);
      setSuccessMessage('Tomador excluido com sucesso');
      setErrorMessage('');
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao excluir tomador');
      setSuccessMessage('');
    } finally {
      setConfirmOpen(false);
      setTarget(null);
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
          <IonTitle>Tomadores</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {successMessage && (
          <div style={{ marginBottom: 16, padding: 12, backgroundColor: '#d4edda', color: '#155724', borderRadius: 8, border: '1px solid #c3e6cb' }}>
            {successMessage}
          </div>
        )}
        {errorMessage && (
          <div style={{ marginBottom: 16, padding: 12, backgroundColor: '#f8d7da', color: '#721c24', borderRadius: 8, border: '1px solid #f5c6cb' }}>
            {errorMessage}
          </div>
        )}
        {loading && <div>Carregando...</div>}
        {error && <div>Erro ao carregar tomadores</div>}
        <ListTable
          items={data}
          onEdit={onEdit}
          onDelete={onDelete}
          onDetail={onDetail}
          emptyMessage="Não há tomadores cadastrados"
        />
        <FloatingActionButton onClick={() => history.push('/tomador/new')} />
        <ConfirmDialog isOpen={confirmOpen} onCancel={() => setConfirmOpen(false)} onConfirm={doDelete} message={`Deseja realmente excluir ${target?.nome || ''}?`} />
      </IonContent>
    </IonPage>
  );
};

export default TomadorIndex;
