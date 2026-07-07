import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { formatDateForInput, isValidDateInput, maskDateInput } from '../../utils/date';
import { useHistory, useParams } from 'react-router-dom';

import empresaService from '../../services/empresaService';
import useEmpresas from '../../hooks/useEmpresas';

const EmpresaEdit: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const { update } = useEmpresas();
  const [cnpj, setCnpj] = useState('');
  const [nome, setNome] = useState('');
  const [uf, setUf] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const res = await empresaService.get(id);
      setCnpj(res?.cnpj || '');
      setNome(res?.nome || '');
      setUf(res?.uf || '');
      setMunicipio(res?.municipio || '');
      setDataInicio(formatDateForInput(res?.dataInicio));
      setDataFim(formatDateForInput(res?.dataFim));
    })();
  }, [id]);

  const isDataInicioValid = isValidDateInput(dataInicio);
  const isDataFimValid = !dataFim || isValidDateInput(dataFim);
  const canSave = isDataInicioValid && isDataFimValid;

  const [errorMessage, setErrorMessage] = useState('');

  const onSave = async () => {
    if (!canSave) {
      return;
    }

    try {
      await update(id, { cnpj, nome, uf, municipio, dataInicio, dataFim });
      history.push('/empresa', { message: 'Empresa alterada com sucesso', type: 'success' });
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao alterar empresa');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Editar Empresa</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">CNPJ</IonLabel>
          <IonInput value={cnpj} onIonChange={e => setCnpj(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Nome</IonLabel>
          <IonInput value={nome} onIonChange={e => setNome(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">UF</IonLabel>
          <IonInput value={uf} onIonChange={e => setUf(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Município</IonLabel>
          <IonInput value={municipio} onIonChange={e => setMunicipio(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Data Início</IonLabel>
          <IonInput
            value={dataInicio}
            inputMode="numeric"
            maxlength={10}
            pattern="\d{2}/\d{2}/\d{4}"
            placeholder="DD/MM/AAAA"
            onIonChange={e => setDataInicio(maskDateInput(String(e.detail.value || '')))}
          />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Data Fim</IonLabel>
          <IonInput
            value={dataFim || ''}
            inputMode="numeric"
            maxlength={10}
            pattern="\d{2}/\d{2}/\d{4}"
            placeholder="DD/MM/AAAA"
            onIonChange={e => setDataFim(e.detail.value ? maskDateInput(String(e.detail.value)) : null)}
          />
        </IonItem>
        {errorMessage && (
          <div style={{ margin: '16px 0', padding: 12, backgroundColor: '#f8d7da', color: '#721c24', borderRadius: 8, border: '1px solid #f5c6cb' }}>
            {errorMessage}
          </div>
        )}
        <div style={{ padding: 16 }}>
          <IonButton onClick={onSave} disabled={!canSave}>Salvar</IonButton>
          <IonButton onClick={() => history.goBack()} color="medium">Cancelar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default EmpresaEdit;
