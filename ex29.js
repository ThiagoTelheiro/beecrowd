const prompt = require("prompt-sync")();

const idade = Number(prompt("Idade: "));
const mensalidade = prompt("Pagou a mensalidade (Sim/Não): ").toLowerCase();
const lesionado = prompt("Está lesionado (Sim/Não): ").toLowerCase();

if (idade >= 18 && mensalidade === "sim" && lesionado === "nao") {
  console.log("O aluno está liberado para treinar!");
} else {
  console.log("O aluno não está liberado para treinar");
}
