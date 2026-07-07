import { IonButton, IonContent, IonHeader, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';

import empresaService from '../../services/empresaService';

const formatDate = (dateValue: string) => {
  if (!dateValue) return '-';
  try {
    return new Date(dateValue).toLocaleDateString();
  } catch {
    return dateValue;
  }
};

const EmpresaDetail: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await empresaService.get(id);
      setItem(res);
    })();
  }, [id]);

  if (!item) return <IonPage><IonContent>Carregando...</IonContent></IonPage>;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Detalhe Empresa</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel><h2>Nome</h2><p>{item.nome}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>CNPJ</h2><p>{item.cnpj}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>UF</h2><p>{item.uf || '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Município</h2><p>{item.municipio || '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Data Início</h2><p>{formatDate(item.dataInicio)}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Data Fim</h2><p>{formatDate(item.dataFim)}</p></IonLabel>
        </IonItem>
        <div style={{ padding: 16 }}>
          <IonButton onClick={() => history.goBack()}>Voltar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default EmpresaDetail;
