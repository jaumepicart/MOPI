import { router, Stack } from 'expo-router';
import { Boton } from '../componentes/Boton';
import { Pantalla } from '../componentes/Pantalla';
import { Texto } from '../componentes/Texto';

export default function NoEncontrada() {
  return (
    <Pantalla>
      <Stack.Screen options={{ title: 'Mopi' }} />
      <Texto tipo="titulo">Esta página no existe.</Texto>
      <Boton texto="Ir al inicio" onPress={() => router.replace('/')} />
    </Pantalla>
  );
}
