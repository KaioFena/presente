// Data do início do namoro. Formato: ano, mês (0 = janeiro), dia.
const inicio = new Date(2025, 11, 17);

function atualizarTempoJuntos() {
  const hoje = new Date();
  const dataLocal = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const inicioLocal = new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate());
  const dias = Math.floor((dataLocal - inicioLocal) / (1000 * 60 * 60 * 24));

  // Atualiza o título do navegador com a contagem, sem alterar o texto da página.
  if (dias >= 0) {
    document.title = `${dias} dias de nós ♡`;
  }
}

atualizarTempoJuntos();
