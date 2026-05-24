import express from "express";
import cors from "cors";
import { JSONFile } from "lowdb/node";
import { Low } from "lowdb";

const app = express();
const PORTA = 8888;

app.use(cors()); // Abre aplicação para receber requisicoes de outros lugares
app.use(express.json()); // habilita reconhecimento de contéudo no formato JSON chegando servidor

//Configuração de banco de dados no arquivo JSON
const adapter = new JSONFile("db_clientes.json");
const db = new Low(adapter, { clientes: [], contador_clientes: 1 });
await db.read();
// fim da configuracao

/*
  Crie uma rota para cadastrar um novo cliente por nome(string), salario(numero) e habilitacao(booleano)
*/

app.get("/clientes", async (request, response) => {
    response.send({ data: db.data.clientes });
});


app.get("/clientes/:id", async (request, response) => {
  const idClientes = parseInt(request.params.id);

  /*opção para percorrer o array e verificar se o id do cliente é igual ao id recebido na requisição (não recomendado)
  const clientes = db.data.clientes;
  clientes.forEach((cliente) => {
    if (cliente.id === idClientes) 
      response.send({ data: cliente });
  }); */

  const clienteEncontrado = db.data.clientes.find((cliente) => cliente.id === idClientes);

  if (!clienteEncontrado) {
    response.status(404).send({ error: "Cliente não encontrado!" });
  } else {
    response.send({ data: clienteEncontrado });
  }
});


app.post("/clientes", async (request, response) => {
  const meusDados = request.body;
''
  if (!meusDados.nome) {
    response.status(400).send({ error: "O nome do cliente é obrigatório!" });
  } else if (typeof meusDados.salario !== "number" || meusDados.salario < 0) {
    response.status(400).send({ error: "O salário do cliente deve ser zero ou um número positivo!" });
  } else if (typeof meusDados.habilitacao !== "boolean") {
    response.status(400).send({ error: "A habilitação do cliente deve ser um valor booleano!" });
  }

  const novoCliente = { id: db.data.contador_clientes++, ...meusDados };
  db.data.clientes.push(novoCliente);
  await db.write();

  response.status(201).send({ data: novoCliente.nome });
});

app.listen(PORTA, () => {
  console.log("Servidor está rodando");
});