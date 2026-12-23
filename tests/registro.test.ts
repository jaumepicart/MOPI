import assert from 'node:assert/strict';
import { test } from 'node:test';
import { erroresDelPaso, leerPrecio, prepararRegistro, Registro, revisarRegistro } from '../src/logica/registro';

const completo: Registro = {
  forma: 'ninguna', empresa: '', plantilla: '', nombre: 'Ana', telefono: '612 345 678',
  zonas: ['Gràcia'], otraZona: '', dias: ['Lunes'], franjas: ['Noche'], experiencia: 'Sin experiencia',
  trabajos: ['Casas'], precioHora: '',
};

test('Precio por hora', () => {
  assert.equal(leerPrecio(''), null);
  assert.equal(leerPrecio('18,50 €'), 18.5);
  for (const malo of ['0', 'gratis', '-3', '12,345', '1000']) {
    assert.ok(Number.isNaN(leerPrecio(malo)), malo);
  }
});

test('La empresa necesita nombre y número de personas', () => {
  assert.deepEqual(revisarRegistro(completo), {});
  const errores = revisarRegistro({ ...completo, forma: 'empresa', plantilla: '0' });
  assert.deepEqual(Object.keys(errores), ['empresa', 'plantilla']);
});

test('No se envía lo que no toca', () => {
  const r = prepararRegistro({ ...completo, empresa: 'X', plantilla: '4', precioHora: '20' });
  assert.equal(r.empresa, null);
  assert.equal(r.plantilla, null);
  assert.equal(r.precioHora, null);
  assert.equal(r.telefono, '+34612345678');
});

test('Otra zona pide decir cuál', () => {
  const r = { ...completo, zonas: ['Otra zona'] };
  assert.ok(revisarRegistro(r).otraZona);
  assert.deepEqual(revisarRegistro({ ...r, otraZona: 'Badalona' }), {});
  assert.equal(prepararRegistro({ ...completo, otraZona: 'Badalona' }).otraZona, null);
});

test('Cada pantalla revisa solo lo suyo', () => {
  const r = { ...completo, nombre: '', dias: [] };
  assert.deepEqual(Object.keys(erroresDelPaso(r, 1)), ['nombre']);
  assert.deepEqual(Object.keys(erroresDelPaso(r, 2)), ['dias']);
});
