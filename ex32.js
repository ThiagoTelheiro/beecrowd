const prompt = require("prompt-sync")();

let valorCompra = Number(prompt("Valor da compra R$: "));

const clienteVip = prompt("Cliente Vip (Sim/Não): ").toLocaleLowerCase().trim();
const temVip = clienteVip === "sim";

const metodoDePagamento = prompt("Cartão de Cretido, Debito ou Dinheiro: ")
  .toLocaleLowerCase()
  .trim();

if (valorCompra > 200) {
  valorCompra -= valorCompra * 0.1;
}
if (temVip) {
  valorCompra -= valorCompra * 0.05;
}
if (metodoDePagamento === "credito") {
  valorCompra += valorCompra * 0.07;
}

console.log(`Valor Final da compra R$ ${valorCompra.toFixed(2)}`);
