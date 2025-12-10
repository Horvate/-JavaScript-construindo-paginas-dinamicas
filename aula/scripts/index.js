// importa funcionalidade de outros arquivos
import { criarItemDaLista } from "./criarItemDaLista.js";
import verificarListaVazia from "./verificarListaVazia.js";
import { deleteItem } from "./deleteItem.js";
// obtém elementos da página 
const listaCompras = document.getElementById("lista-de-compras")
const botaoAdicionar = document.getElementById("adicionar-item");
// cria "ouvinte" de evento, acionado quando botão for clicado
botaoAdicionar.addEventListener("click", (e) => {
    // evita envio do form
    e.preventDefault();
    // recebe a funcionalidade importada 
    const itemDaLista = criarItemDaLista();
    // Adiciona o elemento itemDaLista como filho dentro do elemento listaCompras
    listaCompras.appendChild(itemDaLista);
    // chama a função verificarListaVazia, e recebe como parametro lista de compras
    verificarListaVazia(listaCompras)
    deleteItem()
});
// chama função varificarListaVazia no carregamento da página
verificarListaVazia(listaCompras)