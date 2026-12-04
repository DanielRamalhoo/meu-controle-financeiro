# Meu Controle Financeiro

Projeto acadêmico do curso de Análise e Desenvolvimento de Sistemas (ADS). A aplicação permite organizar receitas e despesas pessoais e acompanhar o saldo de forma simples.

## Aplicação publicada

[Acesse o Meu Controle Financeiro](https://danielramalhoo.github.io/meu-controle-financeiro/)

## Demonstração da aplicação

![Demonstração do sistema](https://github.com/user-attachments/assets/df2ec870-ad15-4cbc-b994-7080f8f2def4)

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
- Node.js: testes automatizados.
- GitHub Actions: integração contínua.
- GitHub Pages: publicação da aplicação.

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo `index.html` no navegador ou utilize o Live Server.

Não é necessário instalar dependências para utilizar a aplicação.

## Organização e responsabilidades (SRP)

Cada arquivo JavaScript possui uma responsabilidade principal, facilitando a leitura, a manutenção e os testes do código.

- `index.html`: interface.
- `style.css`: aparência.
- `js/app.js`: interação com a tela.
- `js/calculos.js`: cálculos e formatação monetária.
- `js/movimentacoes.js`: criação e exclusão de registros.
- `js/storage.js`: salvamento e carregamento dos dados.
- `tests/calculos.test.js`: testes automatizados.
- `.github/workflows/ci.yml`: automação das verificações.

### Diagrama de responsabilidades

```text
index.html (interface)
  |-- style.css (estilo)
  |-- js/app.js (interação com a tela)
        |-- calculos.js (cálculos financeiros)
        |-- movimentacoes.js (gerenciamento de registros)
        |-- storage.js (armazenamento dos dados)
```

## Testes automatizados

Foram desenvolvidos três testes utilizando os recursos nativos do Node.js:

- Saldo de uma lista vazia igual a zero.
- Cálculo correto de receitas, despesas e saldo.
- Validação de saldo negativo.

Resultado: 3 testes aprovados e 0 falhas.

Para executar localmente, com o Node.js instalado, utilize:

```bash
node --test
```

## CI/CD

O GitHub Actions realiza verificações automáticas do código com ESLint e executa os testes automatizados.

O GitHub Pages realiza a publicação automática da aplicação a partir da branch main.

## Uso de inteligência artificial

O ChatGPT foi utilizado como apoio à refatoração, preparação de testes, configuração do CI/CD e documentação do projeto.

Veja o [registro de uso de IA](docs/prompts/registro.md).

## Integrantes

- Daniel Ramalho
- Rayan Cavalcante
- Allan de Lima
- Tiago Domingos
- Ilairy Armando

## Contribuições realizadas

- Allan de Lima — Desenvolvimento do protótipo da aplicação.
- Daniel Ramalho — Refatoração do código, documentação e configuração do CI/CD.
- Rayan Cavalcante — Testes automatizados.

As melhorias adicionais de Clean Code e tratamento de erros ficaram pendentes nesta versão.
