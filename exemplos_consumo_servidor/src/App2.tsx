import { useState } from "react";

function App2() {

    const [nomes, setNomes] = useState("");
    const [nomeSorteado, setNomeSorteado] = useState("");

  async function sortearNome() {
    const url = "http://localhost:8888/sorteio?nomes="+nomes;
    console.log(url)
    const resposta = await fetch(url);
    const dados = await resposta.json();
    console.log(dados);
    console.log(dados)

    setNomeSorteado(dados.nomeSorteado);
  }

  return (
    <div>
    <h1>Sorteador de Nomes</h1>
    <p>Digite os nomes abaixo separado por vírgula (Ex.: Nome1,Nome2,Nome3...)</p>
    <textarea
        style={{ width: "400px", height: "50px" }}
        value={nomes} onChange={(e) => setNomes(e.target.value)} />
    <br />
    <button onClick={sortearNome}>Sortear Nome</button>
    <h2>O nome sorteado é: {nomeSorteado}</h2>
  </div>
  );
}

export default App2
