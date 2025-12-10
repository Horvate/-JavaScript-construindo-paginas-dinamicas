const listaVazia = document.querySelector(".mensagem-lista-vazia");
export function verificarListaVazia(listaFilm) {
    // Pega todos os <li> dentro de #lista-filmes
    const itensLista = listaFilm.querySelectorAll("li");
    // se lista estiver vazia...
    if (itensLista.length === 0) {
        // exibe mensagem lista vazia
        listaVazia.style.display = "block";
    } else {
        // caso contrário retira mensagem
        listaVazia.style.display = "none";
    }
}

export default verificarListaVazia; 