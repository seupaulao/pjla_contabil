import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';

import ConfirmDialog from '../../components/ConfirmDialog';
import { FloatingActionButton } from '../../components/FloatingActionButton';
import ListTable from '../../components/ListTable';
import { arrowBackOutline, closeOutline } from 'ionicons/icons';
import { useSelection } from '../../context/SelectionContext';
import useTravaContabil from '../../hooks/useTravaContabil';

const TravaContabilIndex: React.FC = () => {
  const history = useHistory();
  const location = useLocation<{ message?: string; type?: 'success' | 'error' }>();
  const { empresaSelecionada } = useSelection();
  const { data, loading, error, remove } = useTravaContabil(empresaSelecionada?.id);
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

  const onEdit = (it: any) => history.push(`/trava-contabil/${it.id}/edit`);
  const onDetail = (it: any) => history.push(`/trava-contabil/${it.id}`);
  const onDelete = (it: any) => { setTarget(it); setConfirmOpen(true); };

  const doDelete = async () => {
    if (!target) return;
    try {
      await remove(target.id);
      setSuccessMessage('Trava contábil excluída com sucesso');
      setErrorMessage('');
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao excluir trava contábil');
      setSuccessMessage('');
    } finally {
      setConfirmOpen(false);
      setTarget(null);
    }
  };

  if (!empresaSelecionada) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonButton fill="clear" onClick={() => history.push('/home')}>
                <IonIcon slot="icon-only" icon={arrowBackOutline} />
              </IonButton>
            </IonButtons>
            <IonTitle>Trava Contábil</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <p>Selecione uma empresa em <strong>Escolher Empresa</strong> no menu principal.</p>
          <IonButton onClick={() => history.push('/home')}>Voltar para Home</IonButton>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton fill="clear" onClick={() => history.push('/home')}>
              <IonIcon slot="icon-only" icon={arrowBackOutline} />
            </IonButton>
          </IonButtons>
          <IonTitle>Trava Contábil</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div style={{ marginBottom: 12, padding: '10px 14px', background: 'linear-gradient(135deg, #1f4e79, #2e6da4)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 15 }}>
          EMPRESA: {empresaSelecionada?.nome}
        </div>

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
        {error && <div>Erro ao carregar trava contábil</div>}
        <ListTable
          items={(data || []).map((it: any) => ({ ...it, subtitle: `${it.ano}/${String(it.mes).padStart(2, '0')} ${it.isClosed ? '🔒' : '🔓'} ${it.isClosed ? 'Fechado' : 'Aberto'}` }))}
          onEdit={onEdit}
          onDelete={onDelete}
          onDetail={onDetail}
          emptyMessage="Não há travas contábeis cadastradas"
        />
        <FloatingActionButton onClick={() => history.push('/trava-contabil/new')} />
        <ConfirmDialog isOpen={confirmOpen} onCancel={() => setConfirmOpen(false)} onConfirm={doDelete} message={`Deseja realmente excluir a trava ${target?.ano}/${String(target?.mes).padStart(2, '0')}?`} />
      </IonContent>
    </IonPage>
  );
};

export default TravaContabilIndex;
