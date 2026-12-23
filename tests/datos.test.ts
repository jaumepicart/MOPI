import assert from 'node:assert/strict';
import { test } from 'node:test';
import { casillasDelMes, fechaLarga, manana, aTexto } from '../src/logica/fecha';
import { codigoPostalValido, Datos, limpiarTelefono, revisarDatos } from '../src/logica/validar';

test('Teléfonos españoles y extranjeros', () => {
  assert.equal(limpiarTelefono('612 345 678'), '+34612345678');
  assert.equal(limpiarTelefono('+34 93-123-45-67'), '+34931234567');
  assert.equal(limpiarTelefono('0033 6 12 34 56 78'), '+33612345678');
  assert.equal(limpiarTelefono('+44 (20) 7946 0958'), '+442079460958');
  for (const malo of ['', '12345', '512345678', '61234567', '+34 12345', 'seis uno dos', '+1234']) {
    assert.equal(limpiarTelefono(malo), null, malo);
  }
});

test('Código postal', () => {
  assert.ok(codigoPostalValido('08001'));
  assert.ok(!codigoPostalValido('8001'));
  assert.ok(!codigoPostalValido('99000'));
});

test('Solo se puede elegir desde mañana, también a final de año', () => {
  const hoy = new Date(2026, 11, 31, 23, 50);
  assert.equal(aTexto(manana(hoy)), '2027-01-01');
  assert.equal(fechaLarga('2027-01-01'), 'viernes, 1 de enero de 2027');
  const bien: Datos = {
    fecha: '2027-01-01', hora: 0, minutos: 0, reparto: '', calle: 'Carrer de Mallorca 1',
    piso: '', cp: '08029', poblacion: 'Barcelona', productos: 'nose', nombre: 'Ana',
    telefono: '612345678',
  };
  assert.deepEqual(revisarDatos(bien, 1, hoy), {});
  assert.ok(revisarDatos({ ...bien, fecha: '2026-12-31' }, 1, hoy).fecha);
  assert.ok(revisarDatos(bien, 2, hoy).reparto);
});

test('El calendario empieza en lunes', () => {
  const casillas = casillasDelMes(2027, 0); // 1 de enero de 2027 es viernes
  assert.equal(casillas.indexOf(casillas.find((c) => c !== null)!), 4);
  assert.equal(casillas.length % 7, 0);
});
