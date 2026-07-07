import { IonButton, IonContent, IonHeader, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelection } from '../../context/SelectionContext';
import travaContabilService from '../../services/travaContabilService';

const TravaContabilDetail: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const { empresaSelecionada } = useSelection();
  const [item, setItem] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await travaContabilService.get(id);
      setItem(res);
    })();
  }, [id]);

  if (!item) return <IonPage><IonContent>Carregando...</IonContent></IonPage>;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Detalhe Trava Contábil</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {empresaSelecionada && (
          <div style={{ marginBottom: 12, padding: '8px 12px', background: '#e8f0fe', borderRadius: 8, border: '1px solid #c4d7f2' }}>
            <strong>EMPRESA: </strong>{empresaSelecionada?.nome}
          </div>
        )}
        <IonItem>
          <IonLabel><h2>Ano</h2><p>{item.ano}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Mês</h2><p>{item.mes}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Status</h2><p>{item.isClosed ? 'Fechado' : 'Aberto'}</p></IonLabel>
        </IonItem>
        <div style={{ padding: 16 }}>
          <IonButton onClick={() => history.goBack()}>Voltar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default TravaContabilDetail;
