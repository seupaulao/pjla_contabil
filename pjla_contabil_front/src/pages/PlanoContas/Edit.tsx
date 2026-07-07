import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonSelect, IonSelectOption, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelection } from '../../context/SelectionContext';
import usePlanoContas from '../../hooks/usePlanoContas';
import planoContasService from '../../services/planoContasService';

const PlanoContasEdit: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const { empresaSelecionada } = useSelection();
  const { update } = usePlanoContas(empresaSelecionada?.id);
  const [codigo, setCodigo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tipo, setTipo] = useState('');
  const [natureza, setNatureza] = useState('');
  const [nivel, setNivel] = useState('');
  const [grupo, setGrupo] = useState('');
  const [subgrupo, setSubgrupo] = useState('');
  const [dreGrupo, setDreGrupo] = useState('');
  const [fluxoCaixaTipo, setFluxoCaixaTipo] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await planoContasService.get(id);
        setCodigo(res?.codigo || '');
        setDescricao(res?.descricao || '');
        setTipo(res?.tipo || '');
        setNatureza(res?.natureza || '');
        setNivel(res?.nivel != null ? String(res.nivel) : '');
        setGrupo(res?.grupo || '');
        setSubgrupo(res?.subgrupo || '');
        setDreGrupo(res?.dreGrupo || '');
        setFluxoCaixaTipo(res?.fluxoCaixaTipo || '');
      } catch {
        setErrorMessage('Erro ao carregar plano de contas');
      }
    })();
  }, [id]);

  const onSave = async () => {
    try {
      await update(id, {
        empresaId: empresaSelecionada?.id,
        codigo,
        descricao,
        tipo: tipo || null,
        natureza: natureza || null,
        nivel: nivel ? Number(nivel) : null,
        grupo: grupo || null,
        subgrupo: subgrupo || null,
        dreGrupo: dreGrupo || null,
        fluxoCaixaTipo: fluxoCaixaTipo || null,
      });
      history.push('/plano-contas', { message: 'Plano de contas alterado com sucesso', type: 'success' });
    } catch (err: any) {
      setErrorMessage(err?.data?.message || err?.message || 'Erro ao alterar plano de contas');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Editar Plano de Contas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {empresaSelecionada && (
          <div style={{ marginBottom: 12, padding: '10px 14px', background: 'linear-gradient(135deg, #1f4e79, #2e6da4)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 14, textAlign: 'right' }}>
            EMPRESA: {empresaSelecionada?.cnpj} - {empresaSelecionada?.nome}
          </div>
        )}
        <IonItem>
          <IonLabel position="stacked">Código</IonLabel>
          <IonInput value={codigo} onIonChange={e => setCodigo(String(e.detail.value || ''))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Descrição</IonLabel>
          <IonInput value={descricao} onIonChange={e => setDescricao(String(e.detail.value || ''))} />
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
          <IonLabel position="stacked">Subgrupo</IonLabel>
          <IonInput value={subgrupo} onIonChange={e => setSubgrupo(String(e.detail.value || ''))} />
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

export default PlanoContasEdit;
