import { IonFab, IonFabButton, IonIcon } from '@ionic/react';

import React from 'react';
import { addOutline } from 'ionicons/icons';

interface Props { onClick?: () => void }

export const FloatingActionButton: React.FC<Props> = ({ onClick }) => (
  <IonFab vertical="bottom" horizontal="end" slot="fixed">
    <IonFabButton onClick={onClick}>
      <IonIcon icon={addOutline} />
    </IonFabButton>
  </IonFab>
);

export default FloatingActionButton;
