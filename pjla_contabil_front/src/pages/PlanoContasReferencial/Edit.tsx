import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonSelect, IonSelectOption, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import usePlanoContasReferencial from '../../hooks/usePlanoContasReferencial';
import planoContasReferencialService from '../../services/planoContasReferencialService';

const PlanoContasReferencialEdit: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const { update } = usePlanoContasReferencial();
  const [codigo, setCodigo] = useState('');
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState('');
  const [natureza, setNatureza] = useState('');
  const [nivel, setNivel] = useState('');
  const [grupo, setGrupo] = useState('');
  const [dreGrupo, setDreGrupo] = useState('');
  const [fluxoCaixaTipo, setFluxoCaixaTipo] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await planoContasReferencialService.get(id);
        setCodigo(res?.codigo || '');
        setNome(res?.nome || '');
        setTipo(res?.tipo || '');
        setNatureza(res?.natureza || '');
        setNivel(res?.nivel != null ? String(res.nivel) : '');
        setGrupo(res?.grupo || '');
        setDreGrupo(res?.dreGrupo || '');
        setFluxoCaixaTipo(res?.fluxoCaixaTipo || '');
      } catch {
        setErrorMessage('Erro ao carregar plano de contas referencial');
      }
    })();
  }, [id]);

  const onSave = async () => {
    try {
      await update(id, {
        codigo,
        nome,
        tipo: tipo || null,
        natureza: natureza || null,
        nivel: nivel ? Number(nivel) : null,
        grupo: grupo || null,
        dreGrupo: dreGrupo || null,
        fluxoCaixaTipo: fluxoCaixaTipo || null,
      });
      history.push('/plano-contas-referencial', { message: 'Plano de contas referencial alterado com sucesso', type: 'success' });
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao alterar plano de contas referencial');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Editar Plano Contas Referencial</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Código</IonLabel>
          <IonInput value={codigo} onIonChange={e => setCodigo(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Nome</IonLabel>
          <IonInput value={nome} onIonChange={e => setNome(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Tipo</IonLabel>
          <IonSelect value={tipo} onIonChange={e => setTipo(String(e.detail.value))}>
            <IonSelectOption value="">Selecione</IonSelectOption>
            <IonSelectOption value="analitica">Analítica</IonSelectOption>
            <IonSelectOption value="sintetica">Sintética</IonSelectOption>
          </IonSelect>
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Natureza</IonLabel>
          <IonSelect value={natureza} onIonChange={e => setNatureza(String(e.detail.value))}>
            <IonSelectOption value="">Selecione</IonSelectOption>
            <IonSelectOption value="devedora">Devedora</IonSelectOption>
            <IonSelectOption value="credora">Credora</IonSelectOption>
          </IonSelect>
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Nível</IonLabel>
          <IonInput type="number" value={nivel} onIonChange={e => setNivel(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Grupo</IonLabel>
          <IonInput value={grupo} onIonChange={e => setGrupo(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">DRE Grupo</IonLabel>
          <IonInput value={dreGrupo} onIonChange={e => setDreGrupo(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Fluxo Caixa Tipo</IonLabel>
          <IonInput value={fluxoCaixaTipo} onIonChange={e => setFluxoCaixaTipo(String(e.detail.value || ''))} />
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

export default PlanoContasReferencialEdit;
