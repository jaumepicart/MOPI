import { StyleSheet, View } from 'react-native';
import { modoPrueba } from '../config/prueba';
import { colores, espacio, fuentes, redondeo } from '../config/tema';
import { Texto } from './Texto';

export function AvisoPrueba({ tipo = 'solicitud' }: { tipo?: 'solicitud' | 'registro' }) {
  if (!modoPrueba) return null;
  return (
    <View style={estilos.caja} accessibilityRole="alert">
      <Texto style={estilos.texto}>
        Modo prueba: {tipo === 'registro' ? 'este registro' : 'esta solicitud'} no se envía
      </Texto>
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: {
    backgroundColor: colores.blanco,
    borderWidth: 4,
    borderStyle: 'dashed',
    borderColor: colores.rojo,
    borderRadius: redondeo.tarjeta,
    padding: espacio.medio,
  },
  texto: { fontFamily: fuentes.fuerte, textAlign: 'center' },
});
