// Fechas en formato "2027-03-09" (año-mes-día), según el reloj del móvil o del ordenador.

export const nombresMes = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];
const nombresDia = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

const dos = (n: number) => String(n).padStart(2, '0');

export function aTexto(fecha: Date) {
  return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`;
}

/** El primer día que se puede elegir. */
export function manana(hoy = new Date()) {
  return new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 1);
}

/** "2027-03-09" -> "martes, 9 de marzo de 2027" */
export function fechaLarga(texto: string) {
  const [a, m, d] = texto.split('-').map(Number);
  return `${nombresDia[new Date(a, m - 1, d).getDay()]}, ${d} de ${nombresMes[m - 1]} de ${a}`;
}

export function horaTexto(hora: number, minutos: number) {
  return `${dos(hora)}:${dos(minutos)}`;
}

/** Las casillas de un mes, empezando en lunes. null = hueco vacío. */
export function casillasDelMes(anio: number, mes: number): (Date | null)[] {
  const huecos = (new Date(anio, mes, 1).getDay() + 6) % 7;
  const dias = new Date(anio, mes + 1, 0).getDate();
  const casillas: (Date | null)[] = [
    ...Array<null>(huecos).fill(null),
    ...Array.from({ length: dias }, (_, i) => new Date(anio, mes, i + 1)),
  ];
  while (casillas.length % 7) casillas.push(null);
  return casillas;
}
