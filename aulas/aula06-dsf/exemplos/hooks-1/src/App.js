/* ganchos */
import Gancho from './components/gancho/gancho';
import GanchoUsestate from './components/gancho-usestate/gancho-usestate';
import GanchoUseeffect from './components/gancho-useeffect/gancho-useeffect';

/* estilização */
import 'bootstrap/dist/css/bootstrap.min.css';
import './components/gancho-usestate/gancho-usestate.css'

function App() {
  return (
    <div className="App">
      <GanchoUsestate />
    </div>
  );
}

export default App;