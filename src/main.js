//API para a página AppProdutos

import express, { request } from "express";
import cors from "cors";

//imports para o banco de dados
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

const app = express();
const PORTA_APP = 8888;


app.use(cors());
app.use(express.json());

//quando utilizar uma váriável em memória:
//let contadorProdutos = 1;
//const produtos = [];

//configuração do banco de dados (sempre antes da definição das rotas)
const adapter = new JSONFile("db.json");
const db = new Low(adapter, {produtos: [], contador_produtos: 1}); // estrutura inicial do banco de dados
await db.read(); // ler os dados do arquivo JSON


//Rotas da API

app.get("/produtos", async (request, response) => {
    response.send({ data: db.data.produtos });  
});

app.get("/produtos/:id", async (request, response) => {
  const idProduto = Number(request.params.id);

  const produtoEncontrado = db.data.produtos.find((produto) => produto.id === idProduto);

  if (produtoEncontrado) {
    response.send({ data: produtoEncontrado });
  } else {
    response.status(404).send({ error: "Produto não encontrado!" });
  }
});

app.post("/produtos", async (request, response) =>{
    const meusDados = request.body;

    if (!meusDados.nome) { // é o mesmo que (meusDados.nome === undefined || meusDados.nome === null || meusDados.nome === "")
        response.status(400).send({ error: "O nome do produto é obrigatório!" });
    } else if (typeof meusDados.preco !== "number" || meusDados.preco <= 0) { // verificar se é número já elimina o null e undefined
        response.status(400).send({ error: "O preço do produto deve ser um número positivo!" });
    } else if (typeof meusDados.estoque !== "number" || meusDados.estoque < 0) {
        response.status(400).send({ error: "O estoque do produto deve ser zero ou um número positivo!" });
    } else if (typeof meusDados.ativo !== "boolean") {
        response.status(400).send({ error: "O campo ativo deve ser um valor booleano!" });
    } else {
        // quando utilizar uma váriável em memória:
        //meusDados.id = contadorProdutos;
        //contadorProdutos++;
        //produtos.push(meusDados);

        //quanto utilizar um banco de dados (arquivo JSON):
        //id: db.data.contador_produtos++ -> atribui o valor atual de contador_produtos a ID e depois incrementa o contador para o próximo produto
        //...meusDados -> espalha as propriedades do objeto meusDados para dentro do novo objeto novoProduto.
        const novoProduto = {id: db.data.contador_produtos++, ...meusDados};

        db.data.produtos.push(novoProduto);
        db.write(); // salvar as alterações no arquivo JSON

        response.status(201).send({ data: { novoProduto } });
    }
});

// Iniciar o servidor (sempre no final do arquivo)
app.listen(PORTA_APP, () => console.log(" 🚀🚀🚀 Servidor rodando"));