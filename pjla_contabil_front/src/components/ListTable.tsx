import { IonButton, IonButtons, IonIcon, IonItem, IonLabel, IonList } from '@ionic/react';
import { createOutline, ellipsisHorizontalOutline, trashOutline } from 'ionicons/icons';

import React from 'react';

type Item = {
  id?: string | number;
  nome?: string;
  cnpj?: string;
  cpfCnpj?: string;
  subtitle?: string;
};

export interface ExtraAction {
  icon: string | ((item: Item) => string);
  onClick: (item: Item) => void;
  color?: string | ((item: Item) => string);
  hidden?: (item: Item) => boolean;
  title?: string | ((item: Item) => string);
}

interface Props {
  items: Item[];
  onEdit?: (item: Item) => void;
  onDelete?: (item: Item) => void;
  onDetail?: (item: Item) => void;
  emptyMessage?: string;
  extraActions?: ExtraAction[];
}

export const ListTable: React.FC<Props> = ({ items, onEdit, onDelete, onDetail, emptyMessage, extraActions }) => {
  if (!items || items.length === 0) return <div>{emptyMessage || 'Nenhum item cadastrado'}</div>;

  return (
    <IonList>
      {items.map((it) => {
        const subtitle = it.subtitle || it.cnpj || it.cpfCnpj || String(it.id);
        return (
          <IonItem key={String(it.id)}>
            <IonLabel>
              <h2>{it.nome || `#${it.id}`}</h2>
              <p>{subtitle}</p>
            </IonLabel>
            <IonButtons slot="end">
              {extraActions?.map((action, i) => {
                if (action.hidden && action.hidden(it)) return null;
                const icon = typeof action.icon === 'function' ? action.icon(it) : action.icon;
                const color = typeof action.color === 'function' ? action.color(it) : action.color;
                const title = typeof action.title === 'function' ? action.title(it) : action.title;
                return (
                  <IonButton key={i} onClick={() => action.onClick(it)} color={color} title={title}>
                    <IonIcon icon={icon} />
                  </IonButton>
                );
              })}
              <IonButton onClick={() => onDetail && onDetail(it)} title="Detalhar">
                <IonIcon icon={ellipsisHorizontalOutline} />
              </IonButton>
              <IonButton onClick={() => onEdit && onEdit(it)} title="Editar">
                <IonIcon icon={createOutline} />
              </IonButton>
              <IonButton color="danger" onClick={() => onDelete && onDelete(it)} title="Excluir">
                <IonIcon icon={trashOutline} />
              </IonButton>
            </IonButtons>
          </IonItem>
        );
      })}
    </IonList>
  );
};

export default ListTable;
