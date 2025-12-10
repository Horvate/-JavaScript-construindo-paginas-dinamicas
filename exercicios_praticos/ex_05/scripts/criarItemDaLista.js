import { criarDiaSemana } from "./criarDiaSemana.js";
// Obtém a referência ao campo de input onde o usuário digita o item
const inputItem = document.getElementById("input-item");
// inicia contador
let contador = 0;
// Exporta a função criarItemDaLista para que possa ser utilizada em outros arquivos
export function criarItemDaLista() {
    // se dados do usuário for vazio...
    if (inputItem.value === "") {
        // exibe um alerta
        alert("Digite o filme que deseja salvar!");
        return
    }
    // cria elementos na página
    const itemFilm = document.createElement("li");
    const containerCheckbox = document.createElement("div");
    const checkboxInput = document.createElement("input");
    const itemcheckbox = document.createElement("span");
    const itemData = document.createElement("p");
    // adiciona class em cada elemento criado
    containerCheckbox.classList.add("container", "checkbox");
    itemcheckbox.classList.add("checkbox");
    checkboxInput.classList.add("input", "fintcheckbox");
    // obtém item de cada checkbox
    itemcheckbox.innerHTML = inputItem.value;
    // declara input do tipo checkbox
    checkboxInput.type = "checkbox";
    // cria id unico para cada input checkbox
    checkboxInput.id = `checkbox_${++contador}`;
    // obtém funcionalidade exportada criarDiaSemana
    const dataCompleta = criarDiaSemana();
    // obtém data e hora para o item
    itemData.innerText = dataCompleta
    containerCheckbox.appendChild(checkboxInput)
    containerCheckbox.appendChild(itemcheckbox);
    itemFilm.appendChild(containerCheckbox);
    itemFilm.appendChild(itemData);
    // limpa o campo após botão for clicado
    inputItem.value = "";
    // Retorna o elemento <li> criado para ser adicionado à lista
    return itemFilm
}