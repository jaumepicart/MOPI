import { Stack } from 'expo-router';
import { BotonVolver } from '../componentes/BotonVolver';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';

export default function QuieroLimpiar() {
  return (
    <Pantalla>
      <Stack.Screen options={{ title: 'Quiero limpiar' }} />
      <BotonVolver />
      <Texto tipo="titulo">Quiero limpiar</Texto>
      <Tarjeta>
        <Texto>Estamos preparando esta pantalla.</Texto>
      </Tarjeta>
    </Pantalla>
  );
}
