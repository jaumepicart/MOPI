// Colores, tamaños y letras de Mopi. Si quieres cambiar el diseño, empieza aquí.

export const colores = {
  amarillo: '#FFD02E',
  marino: '#1D2B6B',
  rojo: '#F0482E',
  blanco: '#FFFFFF',
} as const;

// Letra grande para que se lea bien sin gafas.
export const letra = {
  titulo: 32,
  subtitulo: 24,
  normal: 20,
  boton: 22,
} as const;

// Nunito es una letra redondeada y muy legible.
export const fuentes = {
  normal: 'Nunito_600SemiBold',
  fuerte: 'Nunito_800ExtraBold',
} as const;

export const redondeo = {
  tarjeta: 28,
  boton: 999, // 999 = extremos totalmente redondos
} as const;

export const espacio = {
  pequeno: 8,
  medio: 16,
  grande: 24,
  enorme: 40,
} as const;
