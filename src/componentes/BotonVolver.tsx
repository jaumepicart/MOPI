import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colores, espacio, fuentes, letra, redondeo } from '../config/tema';
import { Icono } from './Icono';

// Vuelve a la pantalla anterior. Si se ha entrado directamente
// (por ejemplo, con un enlace en la web), va al inicio.
export function BotonVolver() {
  const volver = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Pressable
      accessibilityRole="button"
      onPress={volver}
      style={({ pressed }) => [estilos.boton, pressed && estilos.pulsado]}
    >
      <Icono nombre="volver" tamano={28} color={colores.marino} />
      <Text style={estilos.texto}>Volver</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacio.pequeno,
    minHeight: 56,
    paddingHorizontal: espacio.grande,
    borderRadius: redondeo.boton,
    backgroundColor: colores.blanco,
  },
  pulsado: { opacity: 0.8 },
  texto: { color: colores.marino, fontFamily: fuentes.fuerte, fontSize: letra.boton },
});
