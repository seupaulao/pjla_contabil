import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonSelect, IonSelectOption, IonTitle, IonToolbar } from '@ionic/react';
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useSelection } from '../../context/SelectionContext';
import useTravaContabil from '../../hooks/useTravaContabil';

const TravaContabilNew: React.FC = () => {
  const history = useHistory();
  const { empresaSelecionada } = useSelection();
  const { create } = useTravaContabil(empresaSelecionada?.id);
  const [ano, setAno] = useState(String(new Date().getFullYear()));
  const [mes, setMes] = useState(String(new Date().getMonth() + 1));
  const [isClosed, setIsClosed] = useState('false');
  const [errorMessage, setErrorMessage] = useState('');

  const onSave = async () => {
    try {
      await create({
        empresaId: empresaSelecionada?.id,
        ano: Number(ano),
        mes: Number(mes),
        isClosed: isClosed === 'true',
      });
      history.push('/trava-contabil', { message: 'Trava contábil cadastrada com sucesso', type: 'success' });
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao cadastrar trava contábil');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Nova Trava Contábil</IonTitle>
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

export default TravaContabilNew;
