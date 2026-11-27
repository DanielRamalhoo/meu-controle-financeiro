function calcularTotais(movimentacoes) {
  var receitas = 0;
  var despesas = 0;

  for (var i = 0; i < movimentacoes.length; i++) {
    if (movimentacoes[i].tipo === "receita") {
      receitas = receitas + movimentacoes[i].valor;
    } else {
      despesas = despesas + movimentacoes[i].valor;
    }
  }

  var saldo = receitas - despesas;

  return {
    receitas: receitas,
    despesas: despesas,
    saldo: saldo
  };
}

function formatarDinheiro(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}
