const valor = Number(prompt("Digite o valor da conta: "));
const clientes = Number(prompt("Digite a quantidade de clientes: "));

alert(`
  Valor da Conta R$: ${valor.toFixed(2)}
  \nNúmero de Clientes: ${clientes}
  \nValor por Cliente R$: ${(valor / clientes).toFixed(2)}
  `);