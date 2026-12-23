import { StyleSheet } from 'react-native';
import { colores, fuentes } from '../config/tema';
import { Texto } from './Texto';

export function MensajeError({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <Texto style={estilos.error} accessibilityRole="alert">
      {children}
    </Texto>
  );
}

const estilos = StyleSheet.create({
  error: { color: colores.rojo, fontFamily: fuentes.fuerte },
});
