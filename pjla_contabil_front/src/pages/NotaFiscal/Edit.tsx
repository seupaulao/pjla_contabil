import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonSelect, IonSelectOption, IonTextarea, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { formatDateForInput, maskDateInput } from '../../utils/date';
import { useSelection } from '../../context/SelectionContext';
import useNotaFiscal from '../../hooks/useNotaFiscal';
import notaFiscalService from '../../services/notaFiscalService';

const NotaFiscalEdit: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const { empresaSelecionada, tomadorSelecionado } = useSelection();
  const { update } = useNotaFiscal(empresaSelecionada?.id);
  const [numero, setNumero] = useState('');
  const [chave, setChave] = useState('');
  const [xml, setXml] = useState('');
  const [xmlAssinado, setXmlAssinado] = useState('');
  const [protocolo, setProtocolo] = useState('');
  const [status, setStatus] = useState('');
  const [referencia, setReferencia] = useState('');
  const [valorTotal, setValorTotal] = useState('');
  const [dataEmissao, setDataEmissao] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await notaFiscalService.get(id);
        setNumero(String(res?.numero || ''));
        setChave(res?.chave || '');
        setXml(res?.xml || '');
        setXmlAssinado(res?.xmlAssinado || '');
        setProtocolo(res?.protocolo || '');
        setStatus(res?.status || '');
        setReferencia(res?.referencia || '');
        setValorTotal(res?.valorTotal != null ? String(res.valorTotal) : '');
        setDataEmissao(formatDateForInput(res?.dataEmissao));
      } catch {
        setErrorMessage('Erro ao carregar nota fiscal');
      }
    })();
  }, [id]);

  const onSave = async () => {
    try {
      await update(id, {
        empresaId: empresaSelecionada?.id,
        tomadorId: tomadorSelecionado?.id,
        numero: Number(numero),
        chave: chave || null,
        xml,
        xmlAssinado: xmlAssinado || null,
        protocolo: protocolo || null,
        status: status || 'pendente',
        referencia,
        valorTotal: valorTotal ? Number(valorTotal) : null,
        dataEmissao: dataEmissao || null,
      });
      history.push('/nota-fiscal', { message: 'Nota fiscal alterada com sucesso', type: 'success' });
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao alterar nota fiscal');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Editar Nota Fiscal</IonTitle>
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
          <IonLabel position="stacked">Número</IonLabel>
          <IonInput type="number" value={numero} onIonChange={e => setNumero(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Chave</IonLabel>
          <IonInput value={chave} onIonChange={e => setChave(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">XML</IonLabel>
          <IonTextarea rows={4} value={xml} onIonChange={e => setXml(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">XML Assinado</IonLabel>
          <IonTextarea rows={4} value={xmlAssinado} onIonChange={e => setXmlAssinado(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Protocolo</IonLabel>
          <IonInput value={protocolo} onIonChange={e => setProtocolo(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Status</IonLabel>
          <IonSelect value={status} onIonChange={e => setStatus(String(e.detail.value))}>
            <IonSelectOption value="">Selecione</IonSelectOption>
            <IonSelectOption value="pendente">Pendente</IonSelectOption>
            <IonSelectOption value="emitida">Emitida</IonSelectOption>
            <IonSelectOption value="cancelada">Cancelada</IonSelectOption>
          </IonSelect>
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Referência</IonLabel>
          <IonInput value={referencia} onIonChange={e => setReferencia(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Valor Total</IonLabel>
          <IonInput type="number" step="0.01" value={valorTotal} onIonChange={e => setValorTotal(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Data Emissão</IonLabel>
          <IonInput
            value={dataEmissao}
            inputMode="numeric"
            maxlength={10}
            placeholder="DD/MM/AAAA"
            onIonChange={e => setDataEmissao(maskDateInput(String(e.detail.value || '')))}
          />
        </IonItem>
        {errorMessage && (
          <div style={{ margin: '16px 0', padding: 12, backgroundColor: '#f8d7da', color: '#721c24', borderRadius: 8, border: '1px solid #f5c6cb' }}>
            {errorMessage}
          </div>
        )}
        <div style={{ padding: 16 }}>
          <IonButton onClick={onSave}>Salvar</IonButton>
          <IonButton onClick={() => history.goBack()} color="medium">Cancelar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default NotaFiscalEdit;
