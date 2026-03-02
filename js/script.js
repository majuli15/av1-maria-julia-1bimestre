
const form = document.getElementById("form");
const input = document.getElementById("tarefa");
const lista = document.getElementById("lista");
const erro = document.getElementById("erro");


form.addEventListener("submit", function(evento) {
  evento.preventDefault(); 

  const texto = input.value.trim(); 

  if (texto === "") {
    erro.textContent = "Digite uma tarefa!";
  } else {
    erro.textContent = "";
    const item = document.createElement("li");
    item.textContent = texto;
    lista.appendChild(item);
    input.value = ""; 
  }
});
