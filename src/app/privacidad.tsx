import { Stack } from 'expo-router';
import { BotonVolver } from '../componentes/BotonVolver';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';

// BORRADOR. Antes de publicar la app, rellena lo que va entre [corchetes]
// y haz que lo revise una persona experta en protección de datos.
const apartados = [
  {
    titulo: 'Quién guarda tus datos',
    texto: '[PENDIENTE: nombre o empresa responsable, NIF, dirección y correo de contacto]',
  },
  {
    titulo: 'Qué datos guardamos',
    texto:
      'Tu nombre, teléfono, dirección y lo que nos cuentas sobre la limpieza. Si te apuntas para limpiar, también cómo trabajas, tus zonas, horarios, experiencia y tipo de trabajos y, si lo indicas, tu empresa y tu precio por hora. No pedimos DNI, cuenta bancaria ni nacionalidad.',
  },
  {
    titulo: 'Para qué los usamos',
    texto:
      'Para responder a tu solicitud, confirmarte el precio, organizar el equipo y avisarte. Los usamos porque nos lo pides y aceptas esta política.',
  },
  {
    titulo: 'Quién puede verlos',
    texto:
      'Solo la persona responsable de Mopi puede ver tu dirección exacta y tu teléfono. Los datos se guardan con Supabase, que nos da el servicio de base de datos. No los vendemos.',
  },
  {
    titulo: 'Cuánto tiempo',
    texto: '[PENDIENTE: plazo, por ejemplo 12 meses desde el último servicio]',
  },
  {
    titulo: 'Tus derechos',
    texto:
      'Puedes pedir ver, corregir o borrar tus datos, o retirar tu permiso, escribiendo al contacto de arriba. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).',
  },
];

export default function Privacidad() {
  return (
    <Pantalla>
      <Stack.Screen options={{ title: 'Política de privacidad' }} />
      <BotonVolver />
      <Texto tipo="titulo">Política de privacidad</Texto>
      <Tarjeta>
        {apartados.map((a) => (
          <Tarjeta key={a.titulo} style={{ padding: 0 }}>
            <Texto tipo="subtitulo">{a.titulo}</Texto>
            <Texto>{a.texto}</Texto>
          </Tarjeta>
        ))}
      </Tarjeta>
    </Pantalla>
  );
}
