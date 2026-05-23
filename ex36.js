const prompt = require("prompt-sync")();

let soma = 0;

for (let i = 1; i <= 5; i++) {
  const tempoTreino = Number(
    prompt(`Dia ${i} digite seu tempo de treino em minutos: `),
  );

  soma += tempoTreino;
}

console.log(`Tempo total de treinos na semana em minutos: ${soma}`);
