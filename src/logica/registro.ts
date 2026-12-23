import { limpiarTelefono } from './validar';

export type Registro = {
  forma: '' | 'empresa' | 'autonomo' | 'ninguna';
  empresa: string;
  plantilla: string;
  nombre: string;
  telefono: string;
  zonas: string[];
  otraZona: string;
  dias: string[];
  franjas: string[];
  experiencia: string;
  trabajos: string[];
  precioHora: string;
};

export type CampoRegistro = keyof Registro;

export const registroVacio: Registro = {
  forma: '',
  empresa: '',
  plantilla: '',
  nombre: '',
  telefono: '',
  zonas: [],
  otraZona: '',
  dias: [],
  franjas: [],
  experiencia: '',
  trabajos: [],
  precioHora: '',
};

/** "18,50" -> 18.5. null si está vacío; NaN si no es un precio razonable. */
export function leerPrecio(texto: string) {
  const t = texto.trim().replace(/\s*€$/, '').replace(',', '.');
  if (!t) return null;
  const n = /^\d{1,3}(\.\d{1,2})?$/.test(t) ? Number(t) : NaN;
  return n > 0 ? n : NaN;
}

/** Lo que falta o está mal, en el mismo orden en que aparece en pantalla. */
export function revisarRegistro(r: Registro) {
  const errores: Partial<Record<CampoRegistro, string>> = {};
  if (!r.forma) errores.forma = 'Elige cómo trabajas.';
  if (r.forma === 'empresa') {
    if (!r.empresa.trim()) errores.empresa = 'Escribe el nombre de la empresa.';
    if (!/^[1-9]\d{0,3}$/.test(r.plantilla.trim())) {
      errores.plantilla = 'Escribe cuántas personas sois, con un número.';
    }
  }
  if (!r.nombre.trim()) errores.nombre = 'Escribe tu nombre.';
  if (!limpiarTelefono(r.telefono)) {
    errores.telefono =
      'Revisa el teléfono. Ejemplo: 612 345 678. Si es extranjero, pon el prefijo, como +33.';
  }
  if (!r.zonas.length) errores.zonas = 'Elige al menos una zona.';
  if (r.zonas.includes('Otra zona') && !r.otraZona.trim()) {
    errores.otraZona = 'Escribe qué otra zona.';
  }
  if (!r.dias.length) errores.dias = 'Elige al menos un día.';
  if (!r.franjas.length) errores.franjas = 'Elige mañana, tarde o noche.';
  if (!r.experiencia) errores.experiencia = 'Elige tu experiencia.';
  if (!r.trabajos.length) errores.trabajos = 'Elige al menos un tipo de trabajo.';
  if (r.forma !== 'ninguna' && Number.isNaN(leerPrecio(r.precioHora))) {
    errores.precioHora = 'Escribe solo el número, por ejemplo 18,50. O déjalo vacío.';
  }
  return errores;
}

/** Quita lo que no toca según cómo trabaje, antes de enviar. */
export function prepararRegistro(r: Registro) {
  const esEmpresa = r.forma === 'empresa';
  return {
    ...r,
    nombre: r.nombre.trim(),
    telefono: limpiarTelefono(r.telefono)!,
    empresa: esEmpresa ? r.empresa.trim() : null,
    plantilla: esEmpresa ? Number(r.plantilla) : null,
    otraZona: r.zonas.includes('Otra zona') ? r.otraZona.trim() : null,
    precioHora: r.forma === 'ninguna' ? null : leerPrecio(r.precioHora),
  };
}

/** Los campos de la pantalla 1. El resto son de la pantalla 2. */
export const camposPaso1: CampoRegistro[] = [
  'forma', 'empresa', 'plantilla', 'nombre', 'telefono', 'zonas', 'otraZona',
];

export function erroresDelPaso(r: Registro, paso: 1 | 2) {
  return Object.fromEntries(
    Object.entries(revisarRegistro(r)).filter(
      ([campo]) => camposPaso1.includes(campo as CampoRegistro) === (paso === 1),
    ),
  ) as Partial<Record<CampoRegistro, string>>;
}
