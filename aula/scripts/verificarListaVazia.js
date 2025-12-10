// obtém elemento que que exibe a mensagemListaVazia
const mensagemListaVazia = document.querySelector(".mensagem-lista-vazia");
// cria função para verificar se lista está vazia
export function verificarListaVazia(listaCompras) {
    const itemDaLista = listaCompras.querySelectorAll("li");
    // se lista estiver vazia...
    if (itemDaLista.length === 0) {
        // exibe mensagem lista vazia
        mensagemListaVazia.style.display = "block";
    } else {
        // caso contrário retira mensagem
        mensagemListaVazia.style.display = "none";
    }
}
// exporta a funcionalidade verificarListaVAzia
export default verificarListaVazia;
