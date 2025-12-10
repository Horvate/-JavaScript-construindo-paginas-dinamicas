// Exporta a função criarItemDaLista para que possa ser utilizada em outros arquivos
export function criarDiaSemana() {
    // obtém dia da semana
    const diaSemana = new Date().toLocaleDateString("pt-br", {
        weekday: "long"
    });
    // obtém dia do mês
    const dataMes = new Date().toLocaleDateString("pt-br");
    // obtém hora e minutos
    const hora = new Date().toLocaleTimeString("pt-br", {
        hour: "numeric",
        minute: "numeric"
    });
    // monta a informação do dia da semana, data do mês e a hora
    const dataCompleta = `${diaSemana} - ${dataMes} ás ${hora}`;
    // Retorna o elemento dataCompleta criado para ser adicionado à lista
    return dataCompleta;
}