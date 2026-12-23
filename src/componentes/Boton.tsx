import { Pressable, StyleSheet, Text } from 'react-native';
import { colores, espacio, fuentes, letra, redondeo } from '../config/tema';

type Props = {
  texto: string;
  onPress: () => void;
  variante?: 'principal' | 'secundario';
};

// Botón grande y redondo, fácil de pulsar.
export function Boton({ texto, onPress, variante = 'principal' }: Props) {
  const principal = variante === 'principal';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        estilos.boton,
        principal ? estilos.principal : estilos.secundario,
        pressed && estilos.pulsado,
      ]}
    >
      <Text style={[estilos.texto, { color: principal ? colores.blanco : colores.marino }]}>
        {texto}
      </Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    minHeight: 68,
    borderRadius: redondeo.boton,
    borderWidth: 3,
    borderColor: colores.marino,
    paddingHorizontal: espacio.grande,
    paddingVertical: espacio.medio,
    alignItems: 'center',
    justifyContent: 'center',
  },
  principal: { backgroundColor: colores.marino },
  secundario: { backgroundColor: colores.blanco },
  pulsado: { opacity: 0.8 },
  texto: { fontFamily: fuentes.fuerte, fontSize: letra.boton, textAlign: 'center' },
});
