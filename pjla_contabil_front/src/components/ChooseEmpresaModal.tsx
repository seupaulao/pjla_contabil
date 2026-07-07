import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonModal,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import React, { useEffect, useState } from 'react';

import empresaService from '../services/empresaService';
import { useSelection } from '../context/SelectionContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const ChooseEmpresaModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { setEmpresaSelecionada } = useSelection();
  const [searchId, setSearchId] = useState('');
  const [empresa, setEmpresa] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setSearchId('');
      setEmpresa(null);
      setMessage('');
    }
  }, [isOpen]);

  const searchEmpresa = async () => {
    if (!searchId.trim()) {
      setMessage('Informe o ID da empresa para pesquisar.');
      setEmpresa(null);
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await empresaService.get(searchId.trim());
      setEmpresa(response || null);

      if (!response) {
        setMessage('Empresa não encontrada.');
      }
    } catch (error: any) {
      setEmpresa(null);
      setMessage(error?.data?.message || error?.message || 'Não foi possível localizar a empresa.');
    } finally {
      setLoading(false);
    }
  };

  const confirmSelection = () => {
    if (!empresa) {
      setMessage('Pesquise uma empresa antes de confirmar.');
      return;
    }

    setEmpresaSelecionada(empresa);
    onClose();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose} breakpoints={[0, 0.9]} initialBreakpoint={0.9}>
      <IonToolbar>
        <IonTitle>Escolher Empresa</IonTitle>
      </IonToolbar>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">ID Empresa</IonLabel>
          <IonInput
            value={searchId}
            inputMode="numeric"
            onIonChange={(event) => setSearchId(String(event.detail.value || ''))}
            placeholder="Digite o ID"
          />
        </IonItem>

        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <IonButton expand="block" onClick={searchEmpresa} disabled={loading}>
            {loading ? 'Pesquisando...' : 'Pesquisar'}
          </IonButton>
          <IonButton expand="block" color="medium" onClick={onClose}>Cancelar</IonButton>
        </div>

        {message && (
          <IonText color="medium" style={{ display: 'block', marginTop: 12 }}>
            {message}
          </IonText>
        )}

        {empresa && (
          <div
            style={{
              marginTop: 16,
              padding: 12,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #1f4e79, #2e6da4)',
              color: '#fff',
              border: '1px solid #2e6da4',
              boxShadow: '0 4px 12px rgba(31, 78, 121, 0.25)',
            }}
          >
            <strong>Detalhe da empresa</strong>
            <p style={{ margin: '8px 0 0' }}>CNPJ: {empresa.cnpj || '—'}</p>
            <p style={{ margin: '4px 0 0' }}>Nome: {empresa.nome || '—'}</p>
            <p style={{ margin: '4px 0 0' }}>UF: {empresa.uf || '—'}</p>
            <p style={{ margin: '4px 0 0' }}>Município: {empresa.municipio || '—'}</p>
          </div>
        )}

        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <IonButton expand="block" color="primary" onClick={confirmSelection} disabled={!empresa}>Confirmar</IonButton>
          <IonButton expand="block" color="warning" onClick={onClose}>Cancelar</IonButton>
        </div>
      </IonContent>
    </IonModal>
  );
};

export default ChooseEmpresaModal;
