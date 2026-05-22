const prompt = require("prompt-sync")();

let valorCompra = Number(prompt("Valor da compra R$: "));

const clienteVip = prompt("Cliente Vip (Sim/Não): ").toLocaleLowerCase().trim();
const temVip = clienteVip === "sim";

const metodoDePagamento = prompt("Cartão de Cretido ou Debito: ")
  .toLocaleLowerCase()
  .trim();

if (valorCompra > 200) {
  valorCompra += valorCompra * 0.1;
}

console.log(valorCompra);
