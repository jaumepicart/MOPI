import { Redirect, Stack } from 'expo-router';
import { BotonVolver } from '../componentes/BotonVolver';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';
import { useSolicitud } from '../estado/solicitud';

// Paso 2 (fecha, dirección y contacto). Se completa en la parte 4.
export default function DatosLimpieza() {
  const { formulario } = useSolicitud();
  // Si alguien entra aquí sin haber rellenado el paso 1, lo llevamos allí.
  if (!formulario.descripcion.trim()) return <Redirect href="/necesito-limpieza" />;

  return (
    <Pantalla>
      <Stack.Screen options={{ title: 'Tus datos' }} />
      <BotonVolver />
      <Texto tipo="titulo">Tus datos</Texto>
      <Tarjeta>
        <Texto>Estamos preparando esta pantalla.</Texto>
      </Tarjeta>
    </Pantalla>
  );
}
