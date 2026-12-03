const frm = document.querySelector("form");
const resp1 = document.getElementById("outResp1");
const resp2 = document.getElementById("outResp2");
const resp3 = document.getElementById("outResp3");

frm.addEventListener("submit", (evento) => {
  const nome_veiculo = frm.inVeiculo.value;
  const preco_veiculo = Number(frm.inPreco.value);

  const entrada = (preco_veiculo * 0.5).toFixed(2);
  const parcela = ((preco_veiculo * 0.5) / 12).toFixed(2);

  resp1.innerText = `Promoção: ${nome_veiculo}`;
  resp2.innerText = `Entrada de R$: ${entrada}`;
  resp3.innerText = `+12x de R$: ${parcela}`;

  evento.preventDefault();
});
