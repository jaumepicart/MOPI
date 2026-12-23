import { Stack } from 'expo-router';
import { BotonVolver } from '../componentes/BotonVolver';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';

export default function NecesitoLimpieza() {
  return (
    <Pantalla>
      <Stack.Screen options={{ title: 'Necesito limpieza' }} />
      <BotonVolver />
      <Texto tipo="titulo">Necesito limpieza</Texto>
      <Tarjeta>
        <Texto>Estamos preparando esta pantalla.</Texto>
      </Tarjeta>
    </Pantalla>
  );
}
