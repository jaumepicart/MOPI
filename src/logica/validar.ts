import { aTexto, manana } from './fecha';

/**
 * Devuelve el teléfono limpio ("+34612345678") o null si no vale.
 * Sin prefijo, tiene que ser español (9 cifras que empiezan por 6, 7, 8 o 9).
 * Con + o 00 delante se aceptan números de otros países.
 */
export function limpiarTelefono(texto: string) {
  let t = texto.replace(/[\s.\-()]/g, '');
  if (t.startsWith('00')) t = `+${t.slice(2)}`;
  if (/^[6789]\d{8}$/.test(t)) return `+34${t}`;
  if (t.startsWith('+34')) return /^\+34[6789]\d{8}$/.test(t) ? t : null;
  return /^\+[1-9]\d{7,14}$/.test(t) ? t : null;
}

/** Código postal español: 5 cifras, de 01000 a 52999. */
export function codigoPostalValido(texto: string) {
  return /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/.test(texto.trim());
}

export type Datos = {
  fecha: string;
  hora: number | null;
  minutos: number;
  reparto: '' | 'seguidos' | 'semanal' | 'hablamos';
  calle: string;
  piso: string;
  cp: string;
  poblacion: string;
  productos: '' | 'si' | 'no' | 'nose';
  nombre: string;
  telefono: string;
};

export type Campo =
  | 'fecha' | 'hora' | 'reparto' | 'calle' | 'cp' | 'poblacion'
  | 'productos' | 'nombre' | 'telefono';

/** Lo que falta o está mal, en el mismo orden en que aparece en pantalla. */
export function revisarDatos(d: Datos, dias: number, hoy = new Date()) {
  const errores: Partial<Record<Campo, string>> = {};
  if (!d.fecha || d.fecha < aTexto(manana(hoy))) errores.fecha = 'Elige un día, a partir de mañana.';
  if (d.hora === null) errores.hora = 'Elige la hora de inicio.';
  if (dias > 1 && !d.reparto) errores.reparto = 'Elige cómo repartimos los días.';
  if (!d.calle.trim()) errores.calle = 'Escribe la calle y el número.';
  if (!codigoPostalValido(d.cp)) errores.cp = 'El código postal tiene 5 cifras, como 08001.';
  if (!d.poblacion.trim()) errores.poblacion = 'Escribe la población.';
  if (!d.productos) errores.productos = 'Dinos si tienes productos de limpieza.';
  if (!d.nombre.trim()) errores.nombre = 'Escribe tu nombre.';
  if (!limpiarTelefono(d.telefono)) {
    errores.telefono =
      'Revisa el teléfono. Ejemplo: 612 345 678. Si es extranjero, pon el prefijo, como +33.';
  }
  return errores;
}
