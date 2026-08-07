// 1. Seleciona o botão do modo escuro pela classe
const btnTemaEscuro = document.querySelector(".btn-tema-escuro");

// 2. Função responsável por alternar a classe 'tema-escuro' no body
function mudaTema() {
    const corpoPagina = document.body;

    if (corpoPagina.classList.contains("tema-escuro")) {
        corpoPagina.classList.remove("tema-escuro");
    } else {
        corpoPagina.classList.add("tema-escuro");
    }
}

// 3. Adiciona o evento de clique no botão
btnTemaEscuro.addEventListener("click", mudaTema);
