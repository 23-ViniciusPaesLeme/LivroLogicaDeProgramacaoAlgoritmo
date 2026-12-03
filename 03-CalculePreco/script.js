const valor_produto = Number(prompt('Digite o valor do produto: '));

const valor_a_vista = valor_produto - (valor_produto * 0,1);
const valor_parcelado = valor_produto / 3;

alert(`
    \nPreço R$: ${valor_produto.toFixed(2)}
    \nÀ vista R$: ${valor_a_vista.toFixed(2)}
    \nOu 3x de R$: ${valor_parcelado.toFixed(2)}
  `);