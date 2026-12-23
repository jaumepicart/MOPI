// Se importan solo las dos letras que usamos, para que la app pese menos.
import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { colores } from '../config/tema';
import { ProveedorRegistro } from '../estado/registro';
import { ProveedorSolicitud } from '../estado/solicitud';

// La pantalla de carga se queda visible hasta que la letra esté lista.
SplashScreen.preventAutoHideAsync();

// Este archivo envuelve todas las pantallas de la app.
export default function Disposicion() {
  const [cargada, error] = useFonts({ Nunito_600SemiBold, Nunito_800ExtraBold });
  const listo = cargada || error !== null;

  useEffect(() => {
    if (listo) SplashScreen.hideAsync();
  }, [listo]);

  if (!listo) return null;

  return (
    <>
      <StatusBar style="dark" />
      <ProveedorSolicitud>
        <ProveedorRegistro>
          <Stack
            screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colores.amarillo } }}
          />
        </ProveedorRegistro>
      </ProveedorSolicitud>
    </>
  );
}
