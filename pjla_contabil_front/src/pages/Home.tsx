import './Home.css';

import { IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useState } from 'react';

import ChooseEmpresaModal from '../components/ChooseEmpresaModal';
import ChooseTomadorModal from '../components/ChooseTomadorModal';
import travaContabilService from '../services/travaContabilService';
import { useHistory } from 'react-router-dom';
import { useSelection } from '../context/SelectionContext';

const menu = [
  { title: 'Cadastro de Empresas', route: '/empresa', description: 'Gerencie empresas cadastradas com CRUD completo.' },
  { title: 'Escolher Empresa', action: 'empresa', description: 'Selecione a empresa padrão para uso nas telas futuras.' },
  { title: 'Cadastro do Tomador', route: '/tomador', description: 'Gerencie tomadores com criação, edição e detalhe.' },
  { title: 'Escolher Tomador', action: 'tomador', description: 'Selecione o tomador padrão para uso nas telas futuras.' },
  { title: 'Trava Contábil', route: '/trava-contabil', description: 'Configurações de trava contábil por empresa.' },
  { title: 'Cadastro de Nota Fiscal', route: '/nota-fiscal', description: 'Registre e gerencie notas fiscais.' },
//  { title: 'Assinar Nota Fiscal', route: '/nota-fiscal', description: 'Gere XML e assine notas fiscais.' },
  { title: 'Plano Contas Referencial', route: '/plano-contas-referencial', description: 'Consulte e gerencie o plano de contas referencial.' },
  { title: 'Plano de Contas', route: '/plano-contas', description: 'Gerencie planos de contas por empresa.' },
  { title: 'Lançamento', route: '/lancamento', description: 'Registre lançamentos contábeis e seus itens.' },
];

const Home: React.FC = () => {
  const history = useHistory();
  const { empresaSelecionada } = useSelection();
  const [showEmpresaModal, setShowEmpresaModal] = useState(false);
  const [showTomadorModal, setShowTomadorModal] = useState(false);
  const [novoExercicioMsg, setNovoExercicioMsg] = useState('');

  useEffect(() => {
    if (!empresaSelecionada?.id) return;
    (async () => {
      try {
        const res = await travaContabilService.isNovoExercicio(empresaSelecionada.id);
        if (res?.isNovoExercicio) {
          await travaContabilService.newExercicioAutomatico(empresaSelecionada.id);
          setNovoExercicioMsg('Novo exercicio cadastrado');
          setTimeout(() => setNovoExercicioMsg(''), 5000);
        }
      } catch {
        // silencia erro na verificação automática
      }
    })();
  }, [empresaSelecionada?.id]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>PJLA Contábil</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="home-content">
        {novoExercicioMsg && (
          <div style={{ padding: 12, backgroundColor: '#d4edda', color: '#155724', borderRadius: 0, borderBottom: '1px solid #c3e6cb', textAlign: 'center', fontWeight: 700 }}>
            {novoExercicioMsg}
          </div>
        )}
        <div style={{ background: 'linear-gradient(135deg, #1f4e79, #2e6da4)', color: '#fff', padding: 16, borderRadius: 0, marginBottom: 8 }}>
          <strong>Empresa padrão</strong>
          <div style={{ textAlign: 'right', marginTop: 8 }}>
            <div style={{ fontSize: 12, opacity: 0.9 }}>{empresaSelecionada?.cnpj || 'Nenhuma empresa selecionada'}</div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{empresaSelecionada?.nome || 'Selecione a empresa padrão'}</div>
          </div>
        </div>

        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">PJLA Contábil</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonList>
          {menu.map((item) => (
            <IonItem
              button
              key={item.title}
              onClick={() => {
                if (item.action === 'empresa') {
                  setShowEmpresaModal(true);
                  return;
                }

                if (item.action === 'tomador') {
                  setShowTomadorModal(true);
                  return;
                }

                history.push(item.route || '/home');
              }}
            >
              <IonLabel>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>

        <ChooseEmpresaModal isOpen={showEmpresaModal} onClose={() => setShowEmpresaModal(false)} />
        <ChooseTomadorModal isOpen={showTomadorModal} onClose={() => setShowTomadorModal(false)} />
      </IonContent>
    </IonPage>
  );
};

export default Home;
