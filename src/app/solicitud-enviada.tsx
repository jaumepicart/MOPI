import { router, Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import { AvisoPrueba } from '../componentes/AvisoPrueba';
import { Boton } from '../componentes/Boton';
import { Logo } from '../componentes/Logo';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';

export default function SolicitudEnviada() {
  return (
    <Pantalla>
      <Stack.Screen options={{ title: 'Solicitud recibida' }} />
      <Logo ancho={180} />
      <AvisoPrueba />
      <Tarjeta>
        <Texto tipo="titulo" style={estilos.centro}>
          Solicitud recibida.
        </Texto>
        <Texto tipo="subtitulo" style={estilos.centro}>
          Te confirmamos precio y equipo lo antes posible.
        </Texto>
        <Boton texto="Volver al inicio" onPress={() => router.dismissTo('/')} />
      </Tarjeta>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  centro: { textAlign: 'center' },
});
