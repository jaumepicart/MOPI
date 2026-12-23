import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colores, espacio, fuentes, letra, redondeo } from '../config/tema';

type Props<T extends string> = {
  opciones: readonly { valor: T; texto: string }[];
  elegida: string;
  onChange: (valor: T) => void;
};

// Botones para elegir una sola respuesta.
export function Opciones<T extends string>({ opciones, elegida, onChange }: Props<T>) {
  return (
    <View style={estilos.lista} accessibilityRole="radiogroup">
      {opciones.map(({ valor, texto }) => {
        const marcada = valor === elegida;
        return (
          <Pressable
            key={valor}
            accessibilityRole="radio"
            accessibilityState={{ checked: marcada }}
            aria-checked={marcada}
            onPress={() => onChange(valor)}
            style={[estilos.opcion, marcada && estilos.marcada]}
          >
            <Text style={[estilos.texto, marcada && estilos.textoMarcado]}>{texto}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  lista: { gap: espacio.pequeno },
  opcion: {
    minHeight: 60,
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
