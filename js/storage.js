function carregarMovimentacoes() {
  var dados = localStorage.getItem("movimentacoes");

  if (dados === null) {
    return [];
  }

  try {
    return JSON.parse(dados);
  } catch (erro) {
    return [];
  }
}

function salvarMovimentacoes(movimentacoes) {
  localStorage.setItem("movimentacoes", JSON.stringify(movimentacoes));
}
