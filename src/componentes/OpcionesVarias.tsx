import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colores, espacio, fuentes, letra, redondeo } from '../config/tema';

type Props = {
  opciones: readonly { valor: string; texto: string }[];
  elegidas: string[];
  onChange: (elegidas: string[]) => void;
  /** Para listas largas: dos columnas más compactas. */
  dosColumnas?: boolean;
};

// Botones para elegir varias respuestas. Las elegidas llevan ✓.
export function OpcionesVarias({ opciones, elegidas, onChange, dosColumnas }: Props) {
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
            style={[estilos.opcion, dosColumnas && estilos.media, marcada && estilos.marcada]}
          >
            <Text
              style={[
                estilos.texto,
                dosColumnas && estilos.textoPequeno,
                marcada && estilos.textoMarcado,
              ]}
            >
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
  media: { flexBasis: '45%', minHeight: 52, borderRadius: 20, paddingHorizontal: 4 },
  textoPequeno: { fontSize: 16, textAlign: 'center' },
  marcada: { backgroundColor: colores.marino },
  texto: { color: colores.marino, fontFamily: fuentes.fuerte, fontSize: letra.normal },
  textoMarcado: { color: colores.blanco },
});
