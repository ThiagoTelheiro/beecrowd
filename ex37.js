const prompt = require("prompt-sync")();

let soma = 0;

for (let i = 1; i <= 5; i++) {
  const notaDesempemho = Number(
    prompt(`Dia ${i} digite sua nota de desempenho do treino (de 0 a 10): `),
  );

  soma += notaDesempemho;
}

const media = soma / 5;

if (media >= 7) {
  console.log(`Media ${media} (Bom)`);
} else if (media >= 5) {
  console.log(`Media ${media} (Regular)`);
} else {
  console.log(`Media ${media} (Ruim)`);
}
