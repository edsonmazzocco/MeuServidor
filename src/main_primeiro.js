//API para as páginas App1 e App2
//Para funcionar, renomear o arquivo para main.js

//site da documentação do express: https://expressjs.com/pt-br/
//biblioteca com métodos para construir um servidor

import express from "express" // lembrar de colocar "type": "module" no package.json
import cors from "cors"

//criar variável para receber o express
const app = express();
const PORT = 8888 // é uma prática comum usar o nome da var em maiúsculo qdo o conteúdo for algo fixo.

//permitir o acesso desta API em qualquer navegador
app.use(cors());

//criar as rotas
//Tipo da rota: GET / POST / DELETE / PUT
//Caminho (path) da rota: /pagina/exemplo
//Parâmetros: request / response (resposta da requisição)
app.get("/bem_vindo", (request, response) => {
 //   response.send("Acessou a rota Bem-Vindo!"); //devolvendo um texto
    response.send ({mensagem: "Bem-Vindo!", adocoes: 1000}); //devolvendo um objeto
})

//como chamar a rota:
//http://localhost:8888/bem_vindo


app.get("/ola", (req, res) => { // pode usar request, response ou apenas req, res
    response.send({mensagem: "Olá!!! Seja bem-Vindo! Servidor atualizado com nodemon."});
})

// npm i nodemon --save-dev
// Biblioteca para fazer o reload automático do servidor (não precisar parar/subir a cada alteração)
// Alterar no package.json: "start": "nodemon src/main.js"
// Sobe o servidor com npm start

//Exercício
//Crie uma rota que, ao ser chamada, retorne uma mensagem motivacional aleatória.
app.get("/mensagem", (request, response) => {
    const mensagens = [
    "Acredite no seu potencial — grandes conquistas começam com um único passo.",
    "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
    "Não espere pela oportunidade perfeita. Crie-a.",
    "Cada dia é uma nova chance de ser melhor do que ontem.",
    "A persistência transforma o impossível em possível.",
    "Você é mais forte do que pensa e mais capaz do que imagina.",
    "O único limite que existe é aquele que você mesmo cria.",
    "Grandes resultados exigem grandes comprometimentos.",
    "Errar faz parte do processo — desistir é a única derrota real.",
    "Foque no progresso, não na perfeição.",
  ];
    const indice = Math.trunc(Math.random() * mensagens.length);
    response.send({mensagem: mensagens[indice]});
})

//Exercício
//Criar um sorteador
app.get("/sorteio", (request, response) => {
    //o query vai capturar os dados/parâmetros enviados pela URL (depois do ?)
    //o split transforma as strings recebidas em um array Ex.: "Pedro,Matheus,Maria" em {"Pedro","Matheus","Maria"}
    const nomesRecebidos = request.query.nomes.split(",");

    const indice = Math.trunc(Math.random() * nomesRecebidos.length);
    response.send({nomeSorteado: nomesRecebidos[indice]});

    //Exemplo de URL digitada: http://localhost:8888/sorteio?nomes=Pedro,Matheus,Maria
})



//criar uma porta para o servidor. 8888 (variável PORT) é o número da porta usado neste exemplo.
//É prática comum que fique no final do código.
app.listen(PORT, () => {
    console.log("Servidor Rodando! Endereço: http://localhost:8888 🚀");
});