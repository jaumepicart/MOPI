import { Pressable, StyleSheet, Text } from 'react-native';
import { colores, espacio, fuentes, letra, redondeo } from '../config/tema';
import { Icono, NombreIcono } from './Icono';

type Props = {
  icono: NombreIcono;
  titulo: string;
  frase: string;
  color: string;
  compacto: boolean;
  /** Coloca el contenido desde arriba, para que dos botones juntos queden alineados. */
  alineadoArriba?: boolean;
  onPress: () => void;
};

// Botón enorme de la pantalla de inicio: icono, título y una frase.
export function BotonGrande({ icono, titulo, frase, color, compacto, alineadoArriba, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${titulo}. ${frase}`}
      onPress={onPress}
      style={({ pressed }) => [
        estilos.boton,
        { backgroundColor: color },
        alineadoArriba && estilos.alineadoArriba,
        pressed && estilos.pulsado,
      ]}
    >
      <Icono nombre={icono} tamano={compacto ? 40 : 72} color={colores.blanco} />
      <Text style={[estilos.titulo, compacto && estilos.tituloCompacto]}>{titulo}</Text>
      <Text style={estilos.frase}>{frase}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  // flexGrow hace que los dos botones se repartan el hueco libre a partes iguales.
  boton: {
    flexGrow: 1,
    flexBasis: 0,
    minHeight: 144,
    borderRadius: redondeo.tarjeta,
    padding: espacio.medio,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espacio.pequeno,
  },
  alineadoArriba: { justifyContent: 'flex-start', paddingTop: 64 },
  pulsado: { opacity: 0.8, transform: [{ scale: 0.98 }] },
  // Blanco, grande y grueso: se lee bien sobre azul y sobre rojo.
  titulo: {
    color: colores.blanco,
    fontFamily: fuentes.fuerte,
    fontSize: 28,
    textAlign: 'center',
  },
  tituloCompacto: { fontSize: 24 },
  frase: {
    color: colores.blanco,
    fontFamily: fuentes.fuerte,
    fontSize: letra.normal,
    lineHeight: 26,
    textAlign: 'center',
  },
});
