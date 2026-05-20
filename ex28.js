const prompt = require("prompt-sync")();

const valorCompra = Number(prompt("Digite o valor da compra R$: "));
const desconto = valorCompra * 0.1;
const valorTotal = valorCompra - desconto;

if (valorCompra > 100) {
  console.log(`Valor final que o cliente irá pagar: R$ ${valorTotal}`);
} else {
  console.log(`Não há descontos\nValor final que o cliente irá pagar: R$ ${valorCompra}`);
}