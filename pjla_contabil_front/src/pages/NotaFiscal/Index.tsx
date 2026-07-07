import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useRef, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';

import ChooseTomadorModal from '../../components/ChooseTomadorModal';
import ConfirmDialog from '../../components/ConfirmDialog';
import { FloatingActionButton } from '../../components/FloatingActionButton';
import ListTable from '../../components/ListTable';
import { arrowBackOutline, closeOutline, documentOutline, shieldCheckmarkOutline } from 'ionicons/icons';
import notaFiscalService from '../../services/notaFiscalService';
import { useSelection } from '../../context/SelectionContext';
import useNotaFiscal from '../../hooks/useNotaFiscal';

const NotaFiscalIndex: React.FC = () => {
  const history = useHistory();
  const location = useLocation<{ message?: string; type?: 'success' | 'error' }>();
  const { empresaSelecionada, tomadorSelecionado, setTomadorSelecionado } = useSelection();
  const { data, loading, error, remove, load } = useNotaFiscal(empresaSelecionada?.id);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [target, setTarget] = useState<any>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [operando, setOperando] = useState(false);
  const [showTomadorModal, setShowTomadorModal] = useState(false);
  const guardRan = useRef(false);

  useEffect(() => {
    if (guardRan.current) return;
    guardRan.current = true;

    if (!empresaSelecionada) {
      history.replace('/home', { message: 'Empresa obrigatório', type: 'error' });
      return;
    }

    if (!tomadorSelecionado) {
      setShowTomadorModal(true);
    }
  }, [empresaSelecionada, tomadorSelecionado, history]);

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

  const onEdit = (it: any) => history.push(`/nota-fiscal/${it.id}/edit`);
  const onDetail = (it: any) => history.push(`/nota-fiscal/${it.id}`);
  const onDelete = (it: any) => { setTarget(it); setConfirmOpen(true); };

  const doDelete = async () => {
    if (!target) return;
    try {
      await remove(target.id);
      setSuccessMessage('Nota fiscal excluída com sucesso');
      setErrorMessage('');
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao excluir nota fiscal');
      setSuccessMessage('');
    } finally {
      setConfirmOpen(false);
      setTarget(null);
    }
  };

  const handleGenerateXml = async (item: any) => {
    setOperando(true);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      await notaFiscalService.generateXml(item.id);
      setSuccessMessage('XML gerado com sucesso');
      await load();
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao gerar XML');
    } finally {
      setOperando(false);
    }
  };

  const handleAssinar = async (item: any) => {
    setOperando(true);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      await notaFiscalService.assinar(item.id);
      setSuccessMessage('Nota fiscal assinada com sucesso');
      await load();
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao assinar nota fiscal');
    } finally {
      setOperando(false);
    }
  };

  const handleTomadorModalClose = () => {
    setShowTomadorModal(false);
    if (!tomadorSelecionado) {
      history.replace('/home', { message: 'Tomador obrigatório', type: 'error' });
    }
  };

  if (!empresaSelecionada) {
    return null;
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
          <IonTitle>Nota Fiscal</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div style={{ marginBottom: 8, padding: '10px 14px', background: 'linear-gradient(135deg, #1f4e79, #2e6da4)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 14, textAlign: 'right' }}>
          Empresa: {empresaSelecionada?.cnpj} - {empresaSelecionada?.nome}
        </div>
        <div style={{ marginBottom: 12, padding: '10px 14px', background: 'linear-gradient(135deg, #1f4e79, #2e6da4)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 14, textAlign: 'right' }}>
          Tomador: {tomadorSelecionado?.cnpj} - {tomadorSelecionado?.nome}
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
        {error && <div>Erro ao carregar notas fiscais</div>}
        <ListTable
          items={(data || []).map((it: any) => ({ ...it, nome: `Nº ${it.numero}`, subtitle: `${it.status} - ${it.valorTotal ? `R$ ${Number(it.valorTotal).toFixed(2)}` : ''}${it.dataEmissao ? ` - ${new Date(it.dataEmissao).toLocaleDateString()}` : ''}` }))}
          onEdit={onEdit}
          onDelete={onDelete}
          onDetail={onDetail}
          emptyMessage="Não há notas fiscais cadastradas"
          extraActions={[
            {
              icon: documentOutline,
              onClick: (item: any) => handleGenerateXml(item),
              color: 'primary',
              title: 'Gerar XML',
            },
            {
              icon: shieldCheckmarkOutline,
              onClick: (item: any) => handleAssinar(item),
              color: 'success',
              title: 'Assinar',
            },
          ]}
        />
        <FloatingActionButton onClick={() => history.push('/nota-fiscal/new')} />
        <ConfirmDialog isOpen={confirmOpen} onCancel={() => setConfirmOpen(false)} onConfirm={doDelete} message={`Deseja realmente excluir a nota fiscal Nº ${target?.numero}?`} />
        <ChooseTomadorModal isOpen={showTomadorModal} onClose={handleTomadorModalClose} />
      </IonContent>
    </IonPage>
  );
};

export default NotaFiscalIndex;
