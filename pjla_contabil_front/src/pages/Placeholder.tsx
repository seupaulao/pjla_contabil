import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import React from 'react';
import { useHistory } from 'react-router-dom';

interface Props {
  title: string;
  description: string;
}

const Placeholder: React.FC<Props> = ({ title, description }) => {
  const history = useHistory();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{title}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>{title}</h2>
        <p>{description}</p>
        <IonButton onClick={() => history.goBack()}>Voltar</IonButton>
      </IonContent>
    </IonPage>
  );
};

export default Placeholder;
