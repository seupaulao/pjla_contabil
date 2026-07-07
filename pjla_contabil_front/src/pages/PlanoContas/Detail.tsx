import { IonButton, IonContent, IonHeader, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelection } from '../../context/SelectionContext';
import planoContasService from '../../services/planoContasService';

const PlanoContasDetail: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const { empresaSelecionada } = useSelection();
  const [item, setItem] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await planoContasService.get(id);
      setItem(res);
    })();
  }, [id]);

  if (!item) return <IonPage><IonContent>Carregando...</IonContent></IonPage>;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Detalhe Plano de Contas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {empresaSelecionada && (
          <div style={{ marginBottom: 12, padding: '10px 14px', background: 'linear-gradient(135deg, #1f4e79, #2e6da4)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 14, textAlign: 'right' }}>
            EMPRESA: {empresaSelecionada?.cnpj} - {empresaSelecionada?.nome}
          </div>
        )}
        <IonItem>
          <IonLabel><h2>Código</h2><p>{item.codigo}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Descrição</h2><p>{item.descricao}</p></IonLabel>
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
          <IonLabel><h2>Subgrupo</h2><p>{item.subgrupo || '-'}</p></IonLabel>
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

export default PlanoContasDetail;
