//variaveis --> Não usar var! const ou let

/*Exercício 1
Crie uma função chamada calcular imposto. A função deve receber como parâmetro um valor numérico
e retornar o imposto pago sobre este valor. O valor do imposto é 17,5% do valor recebido */

const taxaImposto1 = 0.175

function calcularImposto(valor) {
    const resultado = valor * taxaImposto1;
    return resultado
}

// ou usando arrowfunction:
// const calcularImpostoFuncaoAnonima = (valor)  => valor * taxaImposto;

console.log("O valor do imposto eh de: R$ " + calcularImposto(1000));


/*Crie uma função chamada calcular_imposto_com_isencao.
A função deve receber um valor numérico como parâmetro e calcular o imposto da seguinte forma:
Se o valor for maior que R$ 2.000,00, retorne o imposto de 17,5%.
Caso contrário (se for menor ou igual), a função deve retornar 0, indicando que o valor é isento. */

const taxaImposto2 = 0.175
function calcularImpostoComISencao(valor) {
  if (valor > 2000) {
    const resultado = valor * taxaImposto2;
    return resultado;
  } else {
    return 0;
  }
}

console.log("O valor do imposto eh de: R$ " + calcularImpostoComISencao(2500));
console.log("O valor do imposto eh de: R$ " + calcularImpostoComISencao(900));