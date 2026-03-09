import './App.css'
import Header from './componentes/Header.jsx'
import Footer from './componentes/Footer.jsx'
import BotaoContador from './componentes/BotaoContador.jsx'
import Prato from './componentes/Prato.jsx'
import Bebidas from './componentes/Bebidas.jsx';

function App() {
  return (
    <>
    <Header />
    <div>
      <h1>Olá, Mundo React!</h1>
      <p>Editando o arquivo App.jsx</p>
    </div>
    <div>
      <h2>Testando novos elementos</h2>
    </div>
    <BotaoContador />
    <Prato />
    <Bebidas />
     <Footer />
    </>
  )
}

export default App