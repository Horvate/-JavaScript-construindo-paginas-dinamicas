// Exporta a função gerarDataCompleta para que possa ser utilizada em outros arquivos
export function gerarDataCompleta() {
    // obtém dia da semana
    const diaSemana = new Date().toLocaleDateString("pt-br", {
        weekday: "long"
    });
    // obtém dia, mês e ano
    const data = new Date().toLocaleDateString("pt-br");
    // obtém hora e minutos
    const horaCompleta = new Date().toLocaleTimeString("pt-br", {
        hour: "numeric",
        minute: "numeric"
    });
    // variavel com os dados, dia da semana, dia do mês, hora e minutos
    const dataCompleta = `${diaSemana} (${data}) ás ${horaCompleta}`;
    // Retorna o elemento dataCompleta criado para ser adicionado à lista
    return dataCompleta;
}