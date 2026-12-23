import { StyleSheet, View, ViewProps } from 'react-native';
import { colores, espacio, redondeo } from '../config/tema';

// Caja blanca redondeada para agrupar contenido.
export function Tarjeta({ style, ...resto }: ViewProps) {
  return <View style={[estilos.tarjeta, style]} {...resto} />;
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.blanco,
    borderRadius: redondeo.tarjeta,
    padding: espacio.grande,
    gap: espacio.medio,
  },
});
