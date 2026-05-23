const prompt = require("prompt-sync")();

const clienteVip = prompt(
  "Você é um cliente Vip (Sim/Não): ",
).toLowerCase.trim();
const temVip = clienteVip === "sim";
if (temVip) {
  console.log("Valor a pagar: R$ 0.00 (Cliente VIP)");
  process.exit();
}

const qntHoras = Number(
  prompt(
    "Digite a quantidade de horas que o veículo ficou no estacionamento: ",
  ),
);

if (qntHoras <= 0 || isNaN(qntHoras)) {
  console.log("Por favor digite um valor valido");
  process.exit();
}

let valorEstacionamento;

if (qntHoras <= 1) {
  valorEstacionamento = 5;
} else if (qntHoras <= 3) {
  valorEstacionamento = 10;
} else {
  valorEstacionamento = 10 + (qntHoras - 3) * 3;
}

if (valorEstacionamento > 100) {
  valorEstacionamento *= 0.5;
}

console.log(`Valor a pagar R$: ${valorEstacionamento.toFixed(2)}`);
