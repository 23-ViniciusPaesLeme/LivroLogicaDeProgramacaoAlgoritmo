const nota1 = Number(prompt('Digite a 1ª nota: '));
const nota2 = Number(prompt('Digite a 2ª nota: '));
const media = (nota1 + nota2) / 2

alert(`
  \n1ª Nota: ${nota1.toFixed(1)}
  \n2ª Nota: ${nota2.toFixed(1)}
  \nMédia: ${media.toFixed(1)}
  `);