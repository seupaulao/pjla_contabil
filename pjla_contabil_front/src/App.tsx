/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';
/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';
/* Theme variables */
import './theme/variables.css';

import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { Redirect, Route, Switch } from 'react-router-dom';

import EmpresaDetail from './pages/Empresa/Detail';
import EmpresaEdit from './pages/Empresa/Edit';
import EmpresaIndex from './pages/Empresa/Index';
import EmpresaNew from './pages/Empresa/New';
import Home from './pages/Home';
import { IonReactRouter } from '@ionic/react-router';
import Placeholder from './pages/Placeholder';
import { SelectionProvider } from './context/SelectionContext';
import TomadorDetail from './pages/Tomador/Detail';
import TomadorEdit from './pages/Tomador/Edit';
import TomadorIndex from './pages/Tomador/Index';
import TomadorNew from './pages/Tomador/New';
import TravaContabilDetail from './pages/TravaContabil/Detail';
import TravaContabilEdit from './pages/TravaContabil/Edit';
import TravaContabilIndex from './pages/TravaContabil/Index';
import TravaContabilNew from './pages/TravaContabil/New';
import NotaFiscalDetail from './pages/NotaFiscal/Detail';
import NotaFiscalEdit from './pages/NotaFiscal/Edit';
import NotaFiscalIndex from './pages/NotaFiscal/Index';
import NotaFiscalNew from './pages/NotaFiscal/New';
import PlanoContasReferencialDetail from './pages/PlanoContasReferencial/Detail';
import PlanoContasReferencialEdit from './pages/PlanoContasReferencial/Edit';
import PlanoContasReferencialIndex from './pages/PlanoContasReferencial/Index';
import PlanoContasReferencialNew from './pages/PlanoContasReferencial/New';
import PlanoContasDetail from './pages/PlanoContas/Detail';
import PlanoContasEdit from './pages/PlanoContas/Edit';
import PlanoContasIndex from './pages/PlanoContas/Index';
import PlanoContasNew from './pages/PlanoContas/New';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */



setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <SelectionProvider>
      <IonReactRouter>
        <IonRouterOutlet>
          <Switch>
          <Route exact path="/home">
            <Home />
          </Route>
          <Route exact path="/empresa">
            <EmpresaIndex />
          </Route>
          <Route exact path="/empresa/new">
            <EmpresaNew />
          </Route>
          <Route exact path="/empresa/:id/edit">
            <EmpresaEdit />
          </Route>
          <Route exact path="/empresa/:id">
            <EmpresaDetail />
          </Route>
          <Route exact path="/tomador">
            <TomadorIndex />
          </Route>
          <Route exact path="/tomador/new">
            <TomadorNew />
          </Route>
          <Route exact path="/tomador/:id/edit">
            <TomadorEdit />
          </Route>
          <Route exact path="/tomador/:id">
            <TomadorDetail />
          </Route>
          <Route exact path="/trava-contabil">
            <TravaContabilIndex />
          </Route>
          <Route exact path="/trava-contabil/new">
            <TravaContabilNew />
          </Route>
          <Route exact path="/trava-contabil/:id/edit">
            <TravaContabilEdit />
          </Route>
          <Route exact path="/trava-contabil/:id">
            <TravaContabilDetail />
          </Route>
          <Route exact path="/nota-fiscal">
            <NotaFiscalIndex />
          </Route>
          <Route exact path="/nota-fiscal/new">
            <NotaFiscalNew />
          </Route>
          <Route exact path="/nota-fiscal/:id/edit">
            <NotaFiscalEdit />
          </Route>
          <Route exact path="/nota-fiscal/:id">
            <NotaFiscalDetail />
          </Route>
          <Route exact path="/plano-contas-referencial">
            <PlanoContasReferencialIndex />
          </Route>
          <Route exact path="/plano-contas-referencial/new">
            <PlanoContasReferencialNew />
          </Route>
          <Route exact path="/plano-contas-referencial/:id/edit">
            <PlanoContasReferencialEdit />
          </Route>
          <Route exact path="/plano-contas-referencial/:id">
            <PlanoContasReferencialDetail />
          </Route>
          <Route exact path="/plano-contas">
            <PlanoContasIndex />
          </Route>
          <Route exact path="/plano-contas/new">
            <PlanoContasNew />
          </Route>
          <Route exact path="/plano-contas/:id/edit">
            <PlanoContasEdit />
          </Route>
          <Route exact path="/plano-contas/:id">
            <PlanoContasDetail />
          </Route>
          <Route exact path="/lancamento">
            <Placeholder title="Lançamento" description="Tela de lançamento contábil e seus itens." />
          </Route>
          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </Switch>
        </IonRouterOutlet>
      </IonReactRouter>
    </SelectionProvider>
  </IonApp>
);

export default App;
