import { router, Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import { AvisoPrueba } from '../componentes/AvisoPrueba';
import { Boton } from '../componentes/Boton';
import { Logo } from '../componentes/Logo';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';

export default function Apuntado() {
  return (
    <Pantalla>
      <Stack.Screen options={{ title: 'Apuntado' }} />
      <Logo ancho={180} />
      <AvisoPrueba tipo="registro" />
      <Tarjeta>
        <Texto tipo="titulo" style={estilos.centro}>
          Apuntado.
        </Texto>
        <Texto tipo="subtitulo" style={estilos.centro}>
          Te avisaremos cuando haya servicios.
        </Texto>
        <Boton texto="Volver al inicio" onPress={() => router.dismissTo('/')} />
      </Tarjeta>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  centro: { textAlign: 'center' },
});
