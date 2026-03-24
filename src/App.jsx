import Header from "../components/Header";
import Card from "../components/Card";

function App() {
  return (
    <>
      <Header />

      <div className="cards">

        <Card
          titulo="Listas com map()"
          explicacao="O map percorre arrays e mostra elementos na tela dinamicamente."
          codigo={`const lista = ["React", "JS"];

{lista.map((item) => (
  <p>{item}</p>
))}`}
          dica="Muito usado para listas de dados"
        />

        <Card
          titulo="useEffect"
          explicacao="Executa ações quando o componente carrega ou atualiza."
          codigo={`useEffect(() => {
  console.log("Carregou");
}, []);`}
          dica="Muito usado para APIs"
        />

      </div>
    </>
  );
}

export default App;