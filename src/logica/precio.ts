import { limites, metrosPorPersonaYHora, Tipo } from '../config/limpieza';
import { tarifas } from '../config/tarifas';

type Equipo = { personas: number; horas: number; dias: number };

/** Precio = personas x horas x días x tarifa, más IVA. */
export function calcularPrecio(tipo: Tipo, { personas, horas, dias }: Equipo) {
  // Calculamos en céntimos para que no haya errores de redondeo.
  const base = Math.round(personas * horas * dias * tarifas.porHora[tipo] * 100);
  const iva = Math.round((base * tarifas.iva) / 100);
  return { base: base / 100, iva: iva / 100, total: (base + iva) / 100 };
}

/** 605 -> "605 €", 79.86 -> "79,86 €", 1210.5 -> "1.210,50 €" */
export function enEuros(cantidad: number) {
  const [entero, decimales] = cantidad.toFixed(2).split('.');
  const conPuntos = entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${conPuntos}${decimales === '00' ? '' : `,${decimales}`}\u00a0€`;
}

/**
 * Devuelve un aviso si las horas parecen pocas para esos metros, o null si van bien.
 * Cuenta las horas de un día: personas x horas x 30 m².
 */
export function avisoPocasHoras(m2: number, personas: number, horas: number) {
  if (m2 <= personas * horas * metrosPorPersonaYHora) return null;

  const horasPorPersona = Math.ceil(m2 / (personas * metrosPorPersonaYHora));
  if (horasPorPersona <= limites.horas.max) {
    const quien = personas === 1 ? 'una persona' : `${personas} personas`;
    return `Para ${m2} m², con ${quien} harían falta unas ${horasPorPersona} horas al día.`;
  }

  const gente = Math.ceil(m2 / (limites.horas.max * metrosPorPersonaYHora));
  if (gente <= limites.personas.max) {
    return `Para ${m2} m² harían falta al menos ${gente} personas trabajando ${limites.horas.max} horas.`;
  }
  return `${m2} m² es mucho espacio para un solo día. Lo revisaremos contigo.`;
}
