// Límites y valores iniciales del formulario "Necesito limpieza".

export type Tipo = 'espacio' | 'evento';

export const pestanas: { tipo: Tipo; nombre: string; ejemplo: string }[] = [
  {
    tipo: 'espacio',
    nombre: 'Mi espacio',
    ejemplo:
      'Es mi habitación, hace meses que no la limpio a fondo y hay una mancha en la alfombra.',
  },
  {
    tipo: 'evento',
    nombre: 'Evento',
    ejemplo:
      'Boda de 150 personas en una finca. Hay que limpiar al acabar y dejarla lista para el día siguiente.',
  },
];

export const metros = {
  espacio: { min: 5, max: 300, paso: 5 },
  evento: { min: 50, max: 2000, paso: 50 },
};

export const limites = {
  personas: { min: 1, max: 20 },
  horas: { min: 1, max: 8 },
  dias: { min: 1, max: 14 },
};

export const valoresIniciales = {
  espacio: { descripcion: '', metros: 80, personas: 1, horas: 3, dias: 1 },
  evento: { descripcion: '', metros: 400, personas: 4, horas: 5, dias: 1 },
};

/** Metros cuadrados que suele limpiar una persona en una hora. */
export const metrosPorPersonaYHora = 30;
