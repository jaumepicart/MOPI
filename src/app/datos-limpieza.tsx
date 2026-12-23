import { Redirect, router, Stack } from 'expo-router';
import { useRef, useState } from 'react';
import {
  LayoutChangeEvent,
  ScrollViewInstance,
  StyleSheet,
  TextInputInstance,
  View,
} from 'react-native';
import { Boton } from '../componentes/Boton';
import { BotonVolver } from '../componentes/BotonVolver';
import { Calendario } from '../componentes/Calendario';
import { CampoTexto } from '../componentes/CampoTexto';
import { MensajeError } from '../componentes/MensajeError';
import { Opciones } from '../componentes/Opciones';
import { Pantalla } from '../componentes/Pantalla';
import { SelectorHora } from '../componentes/SelectorHora';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';
import { productos, repartos } from '../config/opciones';
import { espacio } from '../config/tema';
import { useSolicitud } from '../estado/solicitud';
import { Campo, revisarDatos } from '../logica/validar';

export default function DatosLimpieza() {
  const { formulario, datos, cambiarDatos } = useSolicitud();
  const [revisado, setRevisado] = useState(false);
  const desplazamiento = useRef<ScrollViewInstance>(null);
  // Aquí se apunta dónde está cada casilla, para poder llevar a la persona hasta ella.
  const [entradas] = useState(() => new Map<Campo, TextInputInstance | null>());
  const [alturas] = useState(() => new Map<string, number>());
  // Solo se comprueba al entrar: sin el paso 1 relleno, volvemos a él.
  const [faltaPaso1] = useState(() => !formulario.descripcion.trim());
  if (faltaPaso1) return <Redirect href="/necesito-limpieza" />;

  const errores = revisado ? revisarDatos(datos, formulario.dias) : {};

  const anotar = (clave: string) => (e: LayoutChangeEvent) => {
    alturas.set(clave, e.nativeEvent.layout.y);
  };
  // En qué tarjeta está cada campo, para poder llevar a la persona hasta él.
  const tarjetaDe: Record<Campo, string> = {
    fecha: 'cuando', hora: 'horaBloque', reparto: 'reparto', calle: 'donde', cp: 'donde',
    poblacion: 'donde', productos: 'productos', nombre: 'contacto', telefono: 'contacto',
  };

  const continuar = () => {
    const nuevos = revisarDatos(datos, formulario.dias);
    const primero = Object.keys(nuevos)[0] as Campo | undefined;
    setRevisado(true);
    if (!primero) {
      router.push('/resumen-limpieza');
      return;
    }
    const y = (alturas.get(tarjetaDe[primero]) ?? 0) + (alturas.get(primero) ?? 0);
    desplazamiento.current?.scrollTo({ y, animated: true });
    entradas.get(primero)?.focus();
  };

  const campo = (nombre: 'calle' | 'cp' | 'poblacion' | 'nombre' | 'telefono') => ({
    value: datos[nombre],
    onChangeText: (texto: string) => cambiarDatos({ [nombre]: texto }),
    error: errores[nombre],
    alColocar: anotar(nombre),
    refCampo: (e: TextInputInstance | null) => {
      entradas.set(nombre, e);
    },
  });

  return (
    <Pantalla refDesplazamiento={desplazamiento}>
      <Stack.Screen options={{ title: 'Tus datos' }} />
      <BotonVolver />
      <Texto tipo="titulo">Tus datos</Texto>

      <View onLayout={anotar('cuando')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿Qué día empezamos?</Texto>
          <MensajeError>{errores.fecha}</MensajeError>
          <Calendario elegida={datos.fecha} onChange={(fecha) => cambiarDatos({ fecha })} />
        </Tarjeta>
      </View>

      <View onLayout={anotar('horaBloque')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿A qué hora?</Texto>
          <MensajeError>{errores.hora}</MensajeError>
          <SelectorHora hora={datos.hora} minutos={datos.minutos} onChange={cambiarDatos} />
        </Tarjeta>
      </View>

      {formulario.dias > 1 && (
        <View onLayout={anotar('reparto')}>
          <Tarjeta>
            <Texto tipo="subtitulo">¿Cómo repartimos los días?</Texto>
            <MensajeError>{errores.reparto}</MensajeError>
            <Opciones
              opciones={repartos}
              elegida={datos.reparto}
              onChange={(reparto) => cambiarDatos({ reparto })}
            />
          </Tarjeta>
        </View>
      )}

      <View onLayout={anotar('donde')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿Dónde?</Texto>
          <CampoTexto
            etiqueta="Calle y número"
            placeholder="Carrer de Mallorca, 100"
            autoComplete="street-address"
            {...campo('calle')}
          />
          <CampoTexto
            etiqueta="Piso (opcional)"
            placeholder="3º 2ª"
            value={datos.piso}
            onChangeText={(piso) => cambiarDatos({ piso })}
          />
          <CampoTexto
            etiqueta="Código postal"
            placeholder="08001"
            keyboardType="number-pad"
            autoComplete="postal-code"
            maxLength={5}
            {...campo('cp')}
          />
          <CampoTexto etiqueta="Población" placeholder="Barcelona" {...campo('poblacion')} />
        </Tarjeta>
      </View>

      <View onLayout={anotar('productos')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿Tienes productos de limpieza?</Texto>
          <MensajeError>{errores.productos}</MensajeError>
          <Opciones
            opciones={productos}
            elegida={datos.productos}
            onChange={(valor) => cambiarDatos({ productos: valor })}
          />
        </Tarjeta>
      </View>

      <View onLayout={anotar('contacto')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿Cómo te llamamos?</Texto>
          <CampoTexto etiqueta="Nombre" autoComplete="name" {...campo('nombre')} />
          <CampoTexto
            etiqueta="Teléfono"
            placeholder="612 345 678"
            keyboardType="phone-pad"
            autoComplete="tel"
            {...campo('telefono')}
          />
        </Tarjeta>
      </View>

      <View style={estilos.final}>
        {Object.keys(errores).length > 0 && (
          <Tarjeta>
            <MensajeError>Faltan datos. Revisa lo que está marcado en rojo.</MensajeError>
          </Tarjeta>
        )}
        <Boton texto="Ver resumen" onPress={continuar} />
      </View>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  final: { gap: espacio.medio },
});
