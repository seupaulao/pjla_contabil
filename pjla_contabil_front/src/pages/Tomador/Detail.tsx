import { IonButton, IonContent, IonHeader, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';

import tomadorService from '../../services/tomadorService';

const TomadorDetail: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await tomadorService.get(id);
      setItem(res);
    })();
  }, [id]);

  if (!item) return <IonPage><IonContent>Carregando...</IonContent></IonPage>;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Detalhe Tomador</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonItem>
          <IonLabel><h2>Nome</h2><p>{item.nome}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>CNPJ</h2><p>{item.cnpj}</p></IonLabel>
        </IonItem>
        <div style={{ padding: 16 }}>
          <IonButton onClick={() => history.goBack()}>Voltar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default TomadorDetail;
