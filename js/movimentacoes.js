function criarMovimentacao(descricao, valor, tipo, categoria, data) {
  return {
    id: Date.now(),
    descricao: descricao,
    valor: Number(valor),
    tipo: tipo,
    categoria: categoria,
    data: data
  };
}

function excluirMovimentacao(id, movimentacoes) {
  var novaLista = [];

  for (var i = 0; i < movimentacoes.length; i++) {
    if (movimentacoes[i].id !== id) {
      novaLista.push(movimentacoes[i]);
    }
  }

  return novaLista;
}
