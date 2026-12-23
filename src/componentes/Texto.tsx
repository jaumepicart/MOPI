import { Text, TextProps, StyleSheet } from 'react-native';
import { colores, fuentes, letra } from '../config/tema';

type Props = TextProps & {
  tipo?: 'titulo' | 'subtitulo' | 'normal';
};

// Todos los textos de la app salen de aquí, así se ven igual en todas partes.
export function Texto({ tipo = 'normal', style, ...resto }: Props) {
  return (
    <Text
      accessibilityRole={tipo === 'normal' ? undefined : 'header'}
      style={[estilos.base, estilos[tipo], style]}
      {...resto}
    />
  );
}

const estilos = StyleSheet.create({
  base: { color: colores.marino },
  titulo: { fontFamily: fuentes.fuerte, fontSize: letra.titulo },
  subtitulo: { fontFamily: fuentes.fuerte, fontSize: letra.subtitulo },
  normal: { fontFamily: fuentes.normal, fontSize: letra.normal, lineHeight: 28 },
});
