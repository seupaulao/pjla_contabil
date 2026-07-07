import { IonButton, IonContent, IonHeader, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelection } from '../../context/SelectionContext';
import notaFiscalService from '../../services/notaFiscalService';

const NotaFiscalDetail: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const { empresaSelecionada, tomadorSelecionado } = useSelection();
  const [item, setItem] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await notaFiscalService.get(id);
      setItem(res);
    })();
  }, [id]);

  if (!item) return <IonPage><IonContent>Carregando...</IonContent></IonPage>;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Detalhe Nota Fiscal</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {empresaSelecionada && (
          <div style={{ marginBottom: 8, padding: '10px 14px', background: 'linear-gradient(135deg, #1f4e79, #2e6da4)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 14, textAlign: 'right' }}>
            Empresa: {empresaSelecionada?.cnpj} - {empresaSelecionada?.nome}
          </div>
        )}
        {tomadorSelecionado && (
          <div style={{ marginBottom: 12, padding: '10px 14px', background: 'linear-gradient(135deg, #1f4e79, #2e6da4)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 14, textAlign: 'right' }}>
            Tomador: {tomadorSelecionado?.cnpj} - {tomadorSelecionado?.nome}
          </div>
        )}
        <IonItem>
          <IonLabel><h2>Número</h2><p>{item.numero}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Chave</h2><p>{item.chave || '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Status</h2><p>{item.status}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Referência</h2><p>{item.referencia || '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Valor Total</h2><p>{item.valorTotal != null ? `R$ ${Number(item.valorTotal).toFixed(2)}` : '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Data Emissão</h2><p>{item.dataEmissao ? new Date(item.dataEmissao).toLocaleDateString() : '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>Protocolo</h2><p>{item.protocolo || '-'}</p></IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel><h2>XML</h2><p style={{ whiteSpace: 'pre-wrap', fontSize: 12 }}>{(item.xml || '').substring(0, 500)}{(item.xml || '').length > 500 ? '...' : ''}</p></IonLabel>
        </IonItem>
        {item.xmlAssinado && (
          <IonItem>
            <IonLabel><h2>XML Assinado</h2><p style={{ whiteSpace: 'pre-wrap', fontSize: 12 }}>{item.xmlAssinado.substring(0, 500)}{item.xmlAssinado.length > 500 ? '...' : ''}</p></IonLabel>
          </IonItem>
        )}
        <div style={{ padding: 16 }}>
          <IonButton onClick={() => history.goBack()}>Voltar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default NotaFiscalDetail;
