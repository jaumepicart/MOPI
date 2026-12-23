import { Image, StyleSheet, View } from 'react-native';

// La caja marca el tamaño y la imagen la rellena.
// Así el logo se ve igual en el móvil y en la web.
export function Logo({ ancho = 200 }: { ancho?: number }) {
  return (
    <View style={[estilos.caja, { width: ancho }]}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={estilos.imagen}
        resizeMode="contain"
        accessibilityLabel="Mopi"
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { aspectRatio: 1409 / 735, alignSelf: 'center' },
  imagen: { width: '100%', height: '100%' },
});
