import { StyleSheet, Text } from 'react-native';
import { colores, espacio, fuentes, redondeo } from '../config/tema';

// Aviso pequeño para la pantalla de inicio.
export function EtiquetaPrueba() {
  return <Text style={estilos.etiqueta}>Modo prueba</Text>;
}

const estilos = StyleSheet.create({
  etiqueta: {
    alignSelf: 'center',
    overflow: 'hidden',
    backgroundColor: colores.blanco,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colores.rojo,
    borderRadius: redondeo.boton,
    paddingHorizontal: espacio.medio,
    paddingVertical: 2,
    color: colores.marino,
    fontFamily: fuentes.fuerte,
    fontSize: 15,
  },
});
