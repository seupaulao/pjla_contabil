import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useState } from 'react';

import { useHistory } from 'react-router-dom';
import useTomadores from '../../hooks/useTomadores';

const TomadorNew: React.FC = () => {
  const history = useHistory();
  const { create } = useTomadores();
  const [cnpj, setCnpj] = useState('');
  const [nome, setNome] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const onSave = async () => {
    try {
      await create({ cnpj, nome });
      history.push('/tomador', { message: 'Tomador cadastrado com sucesso', type: 'success' });
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao cadastrar tomador');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Novo Tomador</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonItem>
          <IonLabel position="stacked">CNPJ</IonLabel>
          <IonInput value={cnpj} onIonChange={e => setCnpj(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Nome</IonLabel>
          <IonInput value={nome} onIonChange={e => setNome(String(e.detail.value || ''))} />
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

export default TomadorNew;
