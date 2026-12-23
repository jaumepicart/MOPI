import assert from 'node:assert/strict';
import { test } from 'node:test';
import { avisoPocasHoras, calcularPrecio, enEuros } from '../src/logica/precio';

test('Mi espacio: 1 persona, 3 horas, 1 día = 66 € + IVA = 79,86 €', () => {
  const p = calcularPrecio('espacio', { personas: 1, horas: 3, dias: 1 });
  assert.deepEqual(p, { base: 66, iva: 13.86, total: 79.86 });
  assert.equal(enEuros(p.total), '79,86\u00a0€');
});

test('Evento: 4 personas, 5 horas, 1 día = 500 € + IVA = 605 €', () => {
  const p = calcularPrecio('evento', { personas: 4, horas: 5, dias: 1 });
  assert.deepEqual(p, { base: 500, iva: 105, total: 605 });
  assert.equal(enEuros(p.total), '605\u00a0€');
});

test('Precio máximo, con punto de los miles', () => {
  const p = calcularPrecio('evento', { personas: 20, horas: 8, dias: 14 });
  assert.equal(enEuros(p.total), '67.760\u00a0€');
});

test('Aviso solo cuando faltan horas', () => {
  assert.equal(avisoPocasHoras(80, 1, 3), null);
  assert.equal(avisoPocasHoras(90, 1, 3), null);
  assert.equal(avisoPocasHoras(400, 4, 5), null);
  assert.match(avisoPocasHoras(95, 1, 3)!, /unas 4 horas/);
  assert.match(avisoPocasHoras(300, 1, 3)!, /al menos 2 personas/);
});
