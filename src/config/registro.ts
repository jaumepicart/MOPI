// Respuestas que se pueden elegir en "Quiero limpiar".

export const formasDeTrabajar = [
  { valor: 'empresa', texto: 'Empresa' },
  { valor: 'autonomo', texto: 'Soy autónomo' },
  { valor: 'ninguna', texto: 'Ninguna de las dos' },
] as const;

const lista = (...textos: string[]) => textos.map((texto) => ({ valor: texto, texto }));

export const zonas = lista(
  'Ciutat Vella',
  'Eixample',
  'Sants-Montjuïc',
  'Les Corts',
  'Sarrià-Sant Gervasi',
  'Gràcia',
  'Horta-Guinardó',
  'Nou Barris',
  'Sant Andreu',
  'Sant Martí',
  'Área metropolitana',
  'Otra zona',
);

export const diasSemana = lista(
  'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo',
);

export const franjas = lista('Mañana', 'Tarde', 'Noche');

export const experiencias = lista(
  'Sin experiencia', 'Menos de 1 año', 'De 1 a 3 años', 'Más de 3 años',
);

export const trabajos = lista('Casas', 'Negocios', 'Eventos');
