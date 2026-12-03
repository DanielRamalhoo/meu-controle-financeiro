var movimentacoes = carregarMovimentacoes();

var formulario = document.getElementById("formulario");
var lista = document.getElementById("lista");
var filtro = document.getElementById("filtro");
var mensagem = document.getElementById("mensagem");

function preencherDataAtual() {
  document.getElementById("data").value = new Date().toISOString().slice(0, 10);
}

preencherDataAtual();

function atualizarResumo() {
  var totais = calcularTotais(movimentacoes);

  document.getElementById("saldo").textContent = formatarDinheiro(totais.saldo);
  document.getElementById("receitas").textContent = formatarDinheiro(totais.receitas);
  document.getElementById("despesas").textContent = formatarDinheiro(totais.despesas);
}

function removerMovimentacao(id) {
  movimentacoes = excluirMovimentacao(id, movimentacoes);
  salvarMovimentacoes(movimentacoes);
  atualizarTela();
}

function mostrarMovimentacoes() {
  lista.innerHTML = "";

  var tipoEscolhido = filtro.value;
  var encontrou = false;

  for (var i = movimentacoes.length - 1; i >= 0; i--) {
    var item = movimentacoes[i];

    if (tipoEscolhido === "todas" || item.tipo === tipoEscolhido) {
      encontrou = true;

      var linha = document.createElement("div");
      linha.className = "item";

      var informacoes = document.createElement("div");
      var descricao = document.createElement("strong");
      descricao.textContent = item.descricao;

      var detalhes = document.createElement("p");
      detalhes.textContent = item.categoria + " • " + item.data;

      informacoes.appendChild(descricao);
      informacoes.appendChild(detalhes);

      var ladoDireito = document.createElement("div");
      var valor = document.createElement("span");

      if (item.tipo === "receita") {
        valor.className = "valor-receita";
        valor.textContent = "+ " + formatarDinheiro(item.valor);
      } else {
        valor.className = "valor-despesa";
        valor.textContent = "- " + formatarDinheiro(item.valor);
      }

      var botao = document.createElement("button");
      botao.className = "botao-excluir";
      botao.textContent = "Excluir";
      botao.type = "button";

      botao.addEventListener("click", function(id) {
  return function() {
    removerMovimentacao(id);
  };
}(item.id));

      ladoDireito.appendChild(valor);
      ladoDireito.appendChild(document.createTextNode(" "));
      ladoDireito.appendChild(botao);

      linha.appendChild(informacoes);
      linha.appendChild(ladoDireito);
      lista.appendChild(linha);
    }
  }

  if (!encontrou) {
    var texto = document.createElement("p");
    texto.textContent = "Nenhuma movimentação encontrada.";
    lista.appendChild(texto);
  }
}

function atualizarTela() {
  atualizarResumo();
  mostrarMovimentacoes();
}

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();
  mensagem.textContent = "";

  var descricao = document.getElementById("descricao").value.trim();
  var valor = Number(document.getElementById("valor").value);
  var tipo = document.getElementById("tipo").value;
  var categoria = document.getElementById("categoria").value;
  var data = document.getElementById("data").value;

  if (descricao === "" || valor <= 0 || data === "") {
    mensagem.textContent = "Preencha todos os campos corretamente.";
    return;
  }

  var novaMovimentacao = criarMovimentacao(descricao, valor, tipo, categoria, data);
  movimentacoes.push(novaMovimentacao);
  salvarMovimentacoes(movimentacoes);

  formulario.reset();
preencherDataAtual();
atualizarTela();
});

filtro.addEventListener("change", mostrarMovimentacoes);

atualizarTela();
