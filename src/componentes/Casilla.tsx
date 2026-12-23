import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colores, espacio, fuentes } from '../config/tema';
import { Texto } from './Texto';

type Props = { marcada: boolean; texto: string; onChange: (marcada: boolean) => void };

// Casilla grande para marcar.
export function Casilla({ marcada, texto, onChange }: Props) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: marcada }}
      aria-checked={marcada}
      accessibilityLabel={texto}
      onPress={() => onChange(!marcada)}
      style={estilos.fila}
    >
      <View style={[estilos.cuadro, marcada && estilos.cuadroMarcado]}>
        {marcada && <Text style={estilos.tic}>✓</Text>}
      </View>
      <Texto style={estilos.texto}>{texto}</Texto>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', gap: espacio.medio, minHeight: 56 },
  cuadro: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: colores.marino,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cuadroMarcado: { backgroundColor: colores.marino },
  tic: { color: colores.blanco, fontFamily: fuentes.fuerte, fontSize: 26, lineHeight: 30 },
  texto: { flex: 1 },
});
