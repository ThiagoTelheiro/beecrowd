const prompt = require("prompt-sync")();

let valorMensalidade = 120;

const planoMensal = prompt("O aluno tem plano mensal (Sim/Não): ")
  .toLowerCase()
  .trim();
const temPlano = planoMensal === "sim";

const qntTreinos = Number(prompt("Quantidade de treinos no mês: "));
const qntFaltas = Number(prompt("Quantidade de faltas no mês: "));

if (temPlano) {
  valorMensalidade -= valorMensalidade * 0.1;
}

if (qntTreinos > 15) {
  valorMensalidade -= valorMensalidade * 0.05;
}

if (qntFaltas > 3) {
  valorMensalidade += 20;
}

console.log(`Valor Final da mensalidade R$ ${valorMensalidade.toFixed(2)}`);
