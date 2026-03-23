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

        
        const span = document.createElement("span");
        span.textContent = texto;

        
        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";

        btnEditar.onclick = function() {
            const novoTexto = prompt("Editar tarefa:", span.textContent);
            if (novoTexto !== null && novoTexto.trim() !== "") {
                span.textContent = novoTexto;
            }
        };

        
        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";

        btnExcluir.onclick = function() {
            lista.removeChild(item);
        };

        
        item.appendChild(span);
        item.appendChild(btnEditar);
        item.appendChild(btnExcluir);

        lista.appendChild(item);

        input.value = "";
    }
});