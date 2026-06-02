const prompt = require("prompt-sync")();

console.log("Progama números pares e ímpares\nDigite 0 para sair");

let num = Number(prompt("Digite um número: "));

let numPar = 0;
let numImpar = 0;
while (num != 0) {
  num = Number(prompt("Digite um número: "));

  if (num % 2 === 0) {
    numPar++;
  } else {
    numImpar++;
  }
}

console.log(`Números Pares: ${numPar}\nNúmeros Ímpares: ${numImpar}`);
