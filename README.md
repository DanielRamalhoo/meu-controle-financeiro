# Meu Controle Financeiro

Projeto acadêmico do curso de Análise e Desenvolvimento de Sistemas (ADS). A aplicação permite organizar receitas e despesas pessoais e acompanhar o saldo de forma simples.

## Funcionalidades

- Cadastro de receitas e despesas com descrição, valor, categoria e data.
- Cálculo automático de receitas, despesas e saldo.
- Filtro e exclusão de movimentações.
- Salvamento dos dados no próprio navegador (localStorage).

## Tecnologias

- HTML: estrutura da página.
- CSS: aparência e layout.
- JavaScript: funcionamento da aplicação.
- Git e GitHub: versionamento e colaboração.

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo `index.html` no navegador ou utilize o Live Server.

Não é necessário instalar dependências para utilizar a aplicação.

## Organização e responsabilidades (SRP)

Cada arquivo JavaScript possui uma responsabilidade principal. Essa separação facilita a leitura, a manutenção e os testes do código.

```text
index.html (interface)
  |-- style.css (estilo)
  |-- js/app.js (interação com a tela)
        |-- calculos.js (cálculos e formatação monetária)
        |-- movimentacoes.js (criação e exclusão de registros)
        |-- storage.js (salvamento e carregamento dos dados)
```

## Testes automatizados e CI/CD

A equipe está preparando testes dos cálculos financeiros com Node.js. Após a inclusão dos testes, eles poderão ser executados pelo terminal com `node --test`.

A automação das verificações com GitHub Actions está prevista para a versão final.

## Uso de inteligência artificial

O ChatGPT foi utilizado como apoio à refatoração, à preparação de melhorias e à documentação. Os integrantes devem revisar, compreender e testar as sugestões antes de incorporá-las ao projeto.

Veja o [registro de uso de IA](docs/prompts/registro.md).

## Demonstração

Imagem da aplicação e link da versão publicada: pendentes de inclusão na entrega final.

## Integrantes

- Daniel Ramalho — Refatoração do código.
- [Nome do integrante 2] — Clean Code.
- [Nome do integrante 3] — Tratamento de erros e validações.
- [Nome do integrante 4] — Testes automatizados.
