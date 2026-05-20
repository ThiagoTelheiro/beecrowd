const prompt = require("prompt-sync")();

const valorCompra = Number(prompt("Valor da compra: "));

if (valorCompra < 80) {
  console.log("Valor do frete R$12");
} else if (valorCompra < 150) {
  console.log("Valor do frete R$6");
} else {
  console.log("Frete Gratis");
}
