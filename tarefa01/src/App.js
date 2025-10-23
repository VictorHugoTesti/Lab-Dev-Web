import './App.css';

import Challenge from './components/Challenge';
import CssColor from './components/CssColor';
import Exercicio from './components/Exercicio';

function App() {
  return (
    <div className="App">
      <h3>Fatec Matão, SP</h3>
      <h1>Victor Hugo Malipense Testi</h1>
      <h2>Laboratorio de Desenvolvimento Web</h2>
      <hr />
      <CssColor />
      <hr />
      <Challenge />
      <hr />
      <Exercicio />
    </div>
  );
}

export default App;
