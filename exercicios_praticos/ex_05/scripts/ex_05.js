// importa funcionalidade do arquivo criarItemDaLista
import { criarItemDaLista } from "./criarItemDaLista.js";
import verificarListaVazia from "./verificarListaVazia.js";
// obtém elementos da página
const btnSalvar = document.getElementById("salvar-item");
const listaFilm = document.getElementById("lista-de-filmes");
// cria "ouvinte" de evento click, acionado quando botão for clicado
btnSalvar.addEventListener("click", function (evento) {
    // evita envio do form
    evento.preventDefault();
    // recebe a funcionalidade importada
    const itemFilm = criarItemDaLista();
    // Adiciona o elemento itemDaLista como filho dentro do elemento listaCompras
    listaFilm.appendChild(itemFilm);
    verificarListaVazia(listaFilm);
});
 
verificarListaVazia(listaFilm);