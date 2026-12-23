import { Pressable, StyleSheet, Text } from 'react-native';
import { colores, fuentes } from '../config/tema';

type Props = {
  signo: '−' | '+' | '‹' | '›';
  etiqueta: string;
  desactivado: boolean;
  onPress: () => void;
};

// Botón redondo grande de − y +.
export function BotonRedondo({ signo, etiqueta, desactivado, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      accessibilityState={{ disabled: desactivado }}
      disabled={desactivado}
      onPress={onPress}
      style={({ pressed }) => [
        estilos.boton,
        pressed && estilos.pulsado,
        desactivado && estilos.desactivado,
      ]}
    >
      <Text style={estilos.signo}>{signo}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colores.marino,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulsado: { opacity: 0.8 },
  desactivado: { opacity: 0.25 },
  signo: { color: colores.blanco, fontFamily: fuentes.fuerte, fontSize: 34, lineHeight: 40 },
});
