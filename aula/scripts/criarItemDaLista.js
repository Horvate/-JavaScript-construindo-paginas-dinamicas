// importa funcionalidade do arquivo gerarDataCompleta
import { gerarDataCompleta } from "./gerarDataCompleta.js";
// Obtém a referência ao campo de input onde o usuário digita o item 
const inputItem = document.getElementById("input-item");
// inicia contador
let contador = 0;
// Exporta a função criarItemDaLista para que possa ser utilizada em outros arquivos
export function criarItemDaLista() {
    // se inputItem for vazio...
    if (inputItem.value === "") {
        // exibe o alerta
        alert("Por Favor, insira um item!");
        return
    }
    // obtém elementos da lista
    const itemDaLista = document.createElement("li");
    const containerItemDaLista = document.createElement("div");
    const inputCheckbox = document.createElement("input");
    const itemLista = document.createElement("p");
    const exclusao =  document.createElement("img");
    const editar = document.createElement("img");
    const itemData = document.createElement("p");
    // se o checkbox estiver marcado (checked == true), o texto do item da lista recebe um risco
    inputCheckbox.addEventListener("click", function () {
        if (inputCheckbox.checked) {
            itemLista.style.textDecoration = "line-through";
            // se não estiver marcado, o risco é removido
        } else {
            itemLista.style.textDecoration = "none";
        }
    });
    // obtém atributos dos elementos
    containerItemDaLista.classList.add("lista-item-container");
    inputCheckbox.type = "checkbox";
    // incrementa ao contador
    inputCheckbox.id = "checkbox-" + contador++;
    // adiciona class no itemDataHora
    itemData.classList.add("texto-data");
    // exibe item digitado pelo usuário no paragrafo 
    itemLista.innerText = inputItem.value;
    // obtém gerarDataCompleta importada
    const dataCompleta = gerarDataCompleta();
    // exibe para o usuário data, hora e minutos
    itemData.innerText = dataCompleta;
    // adiciona elementos filhos dentro de outros elementos
    containerItemDaLista.appendChild(inputCheckbox);
    containerItemDaLista.appendChild(itemLista);
    itemDaLista.appendChild(containerItemDaLista);
    itemDaLista.appendChild(itemData);
    // limpa o campo de entrada
    inputItem.value = "";
    // Retorna o elemento <li> criado para ser adicionado à lista
    return itemDaLista
}