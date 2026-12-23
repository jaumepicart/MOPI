// DATOS INVENTADOS para enseñar el panel. No poner aquí datos de personas reales.
import { Tipo } from '../config/limpieza';

export const estados = [
  { valor: 'nueva', texto: 'Nueva' },
  { valor: 'buscando', texto: 'Buscando equipo' },
  { valor: 'confirmada', texto: 'Confirmada' },
  { valor: 'hecha', texto: 'Hecha' },
  { valor: 'cancelada', texto: 'Cancelada' },
] as const;

export type Estado = (typeof estados)[number]['valor'];

export const solicitudesEjemplo: {
  id: string;
  estado: Estado;
  nombre: string;
  telefono: string;
  direccion: string;
  tipo: Tipo;
  metros: number;
  personas: number;
  horas: number;
  dias: number;
  fecha: string;
  descripcion: string;
}[] = [
  {
    id: 's1', estado: 'nueva', nombre: 'Lucía Ejemplo', telefono: '600 000 001',
    direccion: 'Calle Inventada, 1, 2º · 08001 Barcelona', tipo: 'espacio', metros: 80,
    personas: 1, horas: 3, dias: 1, fecha: '2027-01-12',
    descripcion: 'Limpieza a fondo del piso. Hay una mancha en la alfombra.',
  },
  {
    id: 's2', estado: 'buscando', nombre: 'Marc Ejemplo', telefono: '600 000 002',
    direccion: 'Camí de Prueba, 5 · 08172 Sant Cugat', tipo: 'evento', metros: 400,
    personas: 4, horas: 5, dias: 1, fecha: '2027-01-23',
    descripcion: 'Boda en una finca. Limpiar al acabar.',
  },
  {
    id: 's3', estado: 'confirmada', nombre: 'Tienda de Muestra', telefono: '600 000 003',
    direccion: 'Carrer Imaginari, 20 · 08012 Barcelona', tipo: 'espacio', metros: 150,
    personas: 2, horas: 3, dias: 4, fecha: '2027-01-08',
    descripcion: 'Local comercial, una vez por semana.',
  },
];

export const personasEjemplo: {
  id: string;
  estado: Estado;
  nombre: string;
  telefono: string;
  forma: string;
  zonas: string;
  disponibilidad: string;
  detalle: string;
}[] = [
  {
    id: 'p1', estado: 'nueva', nombre: 'Ana Ejemplo', telefono: '600 000 011',
    forma: 'Ninguna de las dos', zonas: 'Gràcia, Eixample',
    disponibilidad: 'Lunes y viernes, por la mañana', detalle: 'De 1 a 3 años · Casas',
  },
  {
    id: 'p2', estado: 'confirmada', nombre: 'Jordi Ejemplo', telefono: '600 000 012',
    forma: 'Autónomo · 18,50 €/h', zonas: 'Toda Barcelona',
    disponibilidad: 'De lunes a sábado, mañana y tarde',
    detalle: 'Más de 3 años · Casas y negocios',
  },
  {
    id: 'p3', estado: 'nueva', nombre: 'Limpiezas de Muestra SL', telefono: '600 000 013',
    forma: 'Empresa · 6 personas', zonas: 'Área metropolitana',
    disponibilidad: 'Fines de semana, noche', detalle: 'Más de 3 años · Eventos',
  },
];
