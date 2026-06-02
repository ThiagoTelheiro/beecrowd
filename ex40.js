const prompt = require("prompt-sync")();

const num = Number(prompt("Digite um Número: "));

if (num < 0 || isNaN(num)) {
  console.log("Digite um número valido!");
  process.exit();
}

let numPar = 0;
let numImpar = 0;

for (let i = 1; i <= num; i++) {
  if (i % 2 === 0) {
    console.log(`${i} é par`);
    numPar++;
  } else {
    console.log(`${i} é ímpar `);
    numImpar++;
  }
}

console.log(
  `Quantidade de números pares: ${numPar}\nQuantidade de números ímpares: ${numImpar}`,
);
