const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Carrega o código original dos cálculos.
const codigo = fs.readFileSync(path.join(__dirname, '../js/calculos.js'), 'utf8');
const contexto = vm.createContext({});
vm.runInContext(codigo, contexto);
const calcularTotais = contexto.calcularTotais;

test('Saldo de uma lista vazia é zero', () => {
  assert.equal(calcularTotais([]).saldo, 0);
});

test('Receitas e despesas são somadas corretamente', () => {
  const totais = calcularTotais([
    { tipo: 'receita', valor: 1000 },
    { tipo: 'receita', valor: 200 },
    { tipo: 'despesa', valor: 300 }
  ]);
  assert.equal(totais.receitas, 1200);
  assert.equal(totais.despesas, 300);
  assert.equal(totais.saldo, 900);
});

test('Saldo pode ser negativo', () => {
  assert.equal(calcularTotais([
    { tipo: 'despesa', valor: 50 }
  ]).saldo, -50);
});
