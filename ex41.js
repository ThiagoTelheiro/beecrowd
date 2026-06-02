const prompt = require("prompt-sync")();

let num = Number(prompt("Digite um número: "));

let soma = 0;
while (num != 0) {
  num = Number(prompt("Digite outro número: "));
  soma++;
}

console.log(`${soma}`);
