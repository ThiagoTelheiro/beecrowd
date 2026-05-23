const prompt = require("prompt-sync")();

let totalTreinos = 0;

for (let i = 1; i <= 7; i++) {
  const resposta = prompt(`Dia ${i} - Treinou? (sim/nao): `)
    .toLowerCase()
    .trim();

  if (resposta === "sim") {
    totalTreinos++;
  }
}

console.log(`Total de dias treinados: ${totalTreinos}`);
