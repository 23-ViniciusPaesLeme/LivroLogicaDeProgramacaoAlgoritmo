const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (ev) => {
  const nome = frm.inNome.value;
  resp.innerText = `Olá ${nome}`;

  ev.preventDefault();
});
