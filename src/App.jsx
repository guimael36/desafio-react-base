import ColoredUppercaseText from './components/ColoredUppercaseText';
import Button from './components/Button';
import './App.css';

function App() {
  return (
    <div className="container">
      <h1>Desafio Base React</h1>

      <section>
        <h2>Desafio 1</h2>
        <ColoredUppercaseText 
          text="texto em vermelho e maiúsculo" 
          color="red" 
        />
        <ColoredUppercaseText 
          text="texto em azul e maiúsculo" 
          color="#0000FF" 
        />
      </section>

      <section>
        <h2>Desafio 2</h2>
        <div className="button-group">
          <Button label="Baixar CV" />
          <Button label="Enviar Mensagem" />
        </div>
      </section>
    </div>
  );
}

export default App;