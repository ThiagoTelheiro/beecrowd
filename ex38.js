const prompt = require("prompt-sync")();

const numAlunos = Number(prompt("Quantidade de Alunos: "));

let soma = 0;
let aprovados = 0;
let emRecuperacao = 0;
let reprovados = 0;

for (let i = 1; i <= numAlunos; i++) {
  const notaAluno = Number(
    prompt(`Digite a nota final do aluno ${i} (de 0 a 10): `),
  );
  soma += notaAluno;

  if (notaAluno >= 7) {
    aprovados++;
  } else if (notaAluno >= 5) {
    emRecuperacao++;
  } else {
    reprovados++;
  }
}

const media = soma / numAlunos;
console.log(`Nota media geral da turma: ${media.toFixed(2)}`);
console.log(
  `Alunos Aprovados: ${aprovados}\nAlunos em Recuperação: ${emRecuperacao}\nAlunos Reprovados: ${reprovados}`,
);
