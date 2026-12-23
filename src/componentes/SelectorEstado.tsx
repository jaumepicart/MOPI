import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colores, espacio, fuentes, redondeo } from '../config/tema';
import { Estado, estados } from '../datos/ejemplos';
import { Texto } from './Texto';

type Props = { estado: Estado; nombre: string; onChange: (estado: Estado) => void };

// Los cinco estados, para cambiar con un toque.
export function SelectorEstado({ estado, nombre, onChange }: Props) {
  return (
    <View style={estilos.caja}>
      <Texto style={estilos.titulo}>Estado</Texto>
      <View
        style={estilos.lista}
        accessibilityRole="radiogroup"
        accessibilityLabel={`Estado de ${nombre}`}
      >
        {estados.map(({ valor, texto }) => {
          const marcado = valor === estado;
          return (
            <Pressable
              key={valor}
              accessibilityRole="radio"
              accessibilityState={{ checked: marcado }}
              aria-checked={marcado}
              onPress={() => onChange(valor)}
              style={[estilos.opcion, marcado && estilos.marcada]}
            >
              <Text style={[estilos.texto, marcado && estilos.textoMarcado]}>
                {marcado ? '✓ ' : ''}
                {texto}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { gap: espacio.pequeno },
  titulo: { fontFamily: fuentes.fuerte },
  lista: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.pequeno },
  opcion: {
    flexGrow: 1,
    minHeight: 48,
    borderRadius: redondeo.boton,
    borderWidth: 2,
    borderColor: colores.marino,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: espacio.medio,
  },
  marcada: { backgroundColor: colores.marino },
  texto: { color: colores.marino, fontFamily: fuentes.fuerte, fontSize: 17 },
  textoMarcado: { color: colores.blanco },
});
