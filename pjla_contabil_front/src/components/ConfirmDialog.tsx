import { IonAlert } from '@ionic/react';
import React from 'react';

interface Props {
  isOpen: boolean;
  header?: string;
  message?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmDialog: React.FC<Props> = ({ isOpen, header = 'Confirmar', message = 'Deseja continuar?', onCancel, onConfirm }) => {
  return (
    <IonAlert
      isOpen={isOpen}
      header={header}
      message={message}
      buttons={[
        { text: 'Cancelar', role: 'cancel', handler: onCancel },
        { text: 'Sim', handler: onConfirm },
      ]}
    />
  );
};

export default ConfirmDialog;
