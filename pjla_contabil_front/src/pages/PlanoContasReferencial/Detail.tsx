import { IonButton, IonContent, IonHeader, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import planoContasReferencialService from '../../services/planoContasReferencialService';

const PlanoContasReferencialDetail: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await planoContasReferencialService.get(id);
      setItem(res);
    })();
  }, [id]);

  if (!item) return <IonPage><IonContent>Carregando...</IonContent></IonPage>;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Detalhe Plano Contas Referencial</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel><h2>Código</h2><p>{item.codigo}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Nome</h2><p>{item.nome}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Tipo</h2><p>{item.tipo || '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Natureza</h2><p>{item.natureza || '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Nível</h2><p>{item.nivel != null ? item.nivel : '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Grupo</h2><p>{item.grupo || '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>DRE Grupo</h2><p>{item.dreGrupo || '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Fluxo Caixa Tipo</h2><p>{item.fluxoCaixaTipo || '-'}</p></IonLabel>
        </IonItem>
        <div style={{ padding: 16 }}>
          <IonButton onClick={() => history.goBack()}>Voltar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default PlanoContasReferencialDetail;
