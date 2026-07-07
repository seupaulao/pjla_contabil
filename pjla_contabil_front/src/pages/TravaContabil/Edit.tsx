import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonSelect, IonSelectOption, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelection } from '../../context/SelectionContext';
import useTravaContabil from '../../hooks/useTravaContabil';
import travaContabilService from '../../services/travaContabilService';

const TravaContabilEdit: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const { empresaSelecionada } = useSelection();
  const { update } = useTravaContabil(empresaSelecionada?.id);
  const [ano, setAno] = useState('');
  const [mes, setMes] = useState('');
  const [isClosed, setIsClosed] = useState('false');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await travaContabilService.get(id);
        setAno(String(res?.ano || ''));
        setMes(String(res?.mes || ''));
        setIsClosed(res?.isClosed ? 'true' : 'false');
      } catch {
        setErrorMessage('Erro ao carregar trava contábil');
      }
    })();
  }, [id]);

  const onSave = async () => {
    try {
      await update(id, {
        empresaId: empresaSelecionada?.id,
        ano: Number(ano),
        mes: Number(mes),
        isClosed: isClosed === 'true',
      });
      history.push('/trava-contabil', { message: 'Trava contábil alterada com sucesso', type: 'success' });
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao alterar trava contábil');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Editar Trava Contábil</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {empresaSelecionada && (
          <div style={{ marginBottom: 12, padding: '8px 12px', background: '#e8f0fe', borderRadius: 8, border: '1px solid #c4d7f2' }}>
            <strong>EMPRESA: </strong>{empresaSelecionada?.nome}
          </div>
        )}
        <IonItem>
          <IonLabel position="stacked">Ano</IonLabel>
          <IonInput type="number" value={ano} onIonChange={e => setAno(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Mês</IonLabel>
          <IonInput type="number" min={1} max={12} value={mes} onIonChange={e => setMes(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Status</IonLabel>
          <IonSelect value={isClosed} onIonChange={e => setIsClosed(String(e.detail.value))}>
            <IonSelectOption value="false">Aberto</IonSelectOption>
            <IonSelectOption value="true">Fechado</IonSelectOption>
          </IonSelect>
        </IonItem>
        {errorMessage && (
          <div style={{ margin: '16px 0', padding: 12, backgroundColor: '#f8d7da', color: '#721c24', borderRadius: 8, border: '1px solid #f5c6cb' }}>
            {errorMessage}
          </div>
        )}
        <div style={{ padding: 16 }}>
          <IonButton onClick={onSave}>Salvar</IonButton>
          <IonButton onClick={() => history.goBack()} color="medium">Cancelar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default TravaContabilEdit;
