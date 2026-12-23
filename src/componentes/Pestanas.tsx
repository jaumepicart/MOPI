import { Pressable, StyleSheet, Text, View } from 'react-native';
import { pestanas, Tipo } from '../config/limpieza';
import { colores, fuentes, letra, redondeo } from '../config/tema';

type Props = { activa: Tipo; onChange: (tipo: Tipo) => void };

export function Pestanas({ activa, onChange }: Props) {
  return (
    <View style={estilos.caja} accessibilityRole="tablist">
      {pestanas.map(({ tipo, nombre }) => {
        const elegida = tipo === activa;
        return (
          <Pressable
            key={tipo}
            accessibilityRole="tab"
            accessibilityState={{ selected: elegida }}
            aria-selected={elegida}
            onPress={() => onChange(tipo)}
            style={[estilos.pestana, elegida && estilos.elegida]}
          >
            <Text style={[estilos.texto, elegida && estilos.textoElegido]}>{nombre}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: {
    flexDirection: 'row',
    backgroundColor: colores.blanco,
    borderRadius: redondeo.boton,
    padding: 6,
    gap: 6,
  },
  pestana: {
    flex: 1,
    minHeight: 56,
    borderRadius: redondeo.boton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  elegida: { backgroundColor: colores.marino },
  texto: { color: colores.marino, fontFamily: fuentes.fuerte, fontSize: letra.boton },
  textoElegido: { color: colores.blanco },
});
