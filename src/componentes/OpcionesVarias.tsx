import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colores, espacio, fuentes, letra, redondeo } from '../config/tema';

type Props = {
  opciones: readonly { valor: string; texto: string }[];
  elegidas: string[];
  onChange: (elegidas: string[]) => void;
};

// Botones para elegir varias respuestas. Las elegidas llevan ✓.
export function OpcionesVarias({ opciones, elegidas, onChange }: Props) {
  return (
    <View style={estilos.lista}>
      {opciones.map(({ valor, texto }) => {
        const marcada = elegidas.includes(valor);
        return (
          <Pressable
            key={valor}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: marcada }}
            aria-checked={marcada}
            accessibilityLabel={texto}
            onPress={() =>
              onChange(marcada ? elegidas.filter((e) => e !== valor) : [...elegidas, valor])
            }
            style={[estilos.opcion, marcada && estilos.marcada]}
          >
            <Text style={[estilos.texto, marcada && estilos.textoMarcado]}>
              {marcada ? '✓ ' : ''}
              {texto}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  lista: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.pequeno },
  opcion: {
    flexGrow: 1,
    minHeight: 56,
    borderRadius: redondeo.boton,
    borderWidth: 3,
    borderColor: colores.marino,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: espacio.medio,
  },
  marcada: { backgroundColor: colores.marino },
  texto: { color: colores.marino, fontFamily: fuentes.fuerte, fontSize: letra.normal },
  textoMarcado: { color: colores.blanco },
});
