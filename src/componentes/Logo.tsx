import { Image, StyleSheet, View } from 'react-native';

// La caja marca el tamaño y la imagen la rellena.
// Así el logo se ve igual en el móvil y en la web.
export function Logo() {
  return (
    <View style={estilos.caja}>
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
  caja: { width: '70%', maxWidth: 320, aspectRatio: 1409 / 735, alignSelf: 'center' },
  imagen: { width: '100%', height: '100%' },
});
