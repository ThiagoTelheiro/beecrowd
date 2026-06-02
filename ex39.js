const prompt = require("prompt-sync")();

let maior;
let menor;

for (let i = 1; i <= 5; i++) {
  const nota = Number(prompt(`Dia ${i} - Nota: `));

  if (i === 1) {
    maior = nota;
    menor = nota;
  } else {
    if (nota > maior) {
      maior = nota;
    }

    if (nota < menor) {
      menor = nota;
    }
  }
}

console.log(`Maior nota: ${maior}`);
console.log(`Menor nota: ${menor}`);