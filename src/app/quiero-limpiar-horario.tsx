import { Redirect, router, Stack } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AvisoPrueba } from '../componentes/AvisoPrueba';
import { Boton } from '../componentes/Boton';
import { BotonVolver } from '../componentes/BotonVolver';
import { CampoTexto } from '../componentes/CampoTexto';
import { Casilla } from '../componentes/Casilla';
import { MensajeError } from '../componentes/MensajeError';
import { Opciones } from '../componentes/Opciones';
import { OpcionesVarias } from '../componentes/OpcionesVarias';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';
import { useCampos } from '../componentes/useCampos';
import { diasSemana, experiencias, franjas, trabajos } from '../config/registro';
import { espacio } from '../config/tema';
import { enviarRegistro } from '../datos/enviarRegistro';
import { useRegistro } from '../estado/registro';
import { CampoRegistro, erroresDelPaso, prepararRegistro } from '../logica/registro';

// En qué tarjeta está cada campo, para poder llevar a la persona hasta él.
const tarjetaDe: Partial<Record<CampoRegistro, string>> = {
  dias: 'horario',
  franjas: 'horario',
  experiencia: 'experiencia',
  trabajos: 'trabajos',
  precioHora: 'precio',
};

export default function QuieroLimpiarPaso2() {
  const { registro, cambiar, mayor, setMayor, acepta, setAcepta, reiniciar } = useRegistro();
  const { desplazamiento, anotar, registrar, irA } = useCampos();
  const [revisado, setRevisado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [fallo, setFallo] = useState('');
  // Solo se comprueba al entrar: sin el paso 1 relleno, volvemos a él.
  const [faltaPaso1] = useState(() => Object.keys(erroresDelPaso(registro, 1)).length > 0);
  if (faltaPaso1) return <Redirect href="/quiero-limpiar" />;

  const errores = revisado ? erroresDelPaso(registro, 2) : {};

  const campoPrecio = {
    value: registro.precioHora,
    onChangeText: (precioHora: string) => cambiar({ precioHora }),
    error: errores.precioHora,
    alColocar: anotar('precioHora'),
    refCampo: registrar('precioHora'),
  };

  const apuntarme = async () => {
    if (enviando) return;
    setRevisado(true);
    const primero = Object.keys(erroresDelPaso(registro, 2))[0] as CampoRegistro | undefined;
    if (primero) {
      setFallo('Faltan datos. Revisa lo que está marcado en rojo.');
      irA(tarjetaDe[primero]!, primero);
      return;
    }
    if (!mayor || !acepta) {
      setFallo('Para apuntarte, marca las dos casillas.');
      return;
    }
    setEnviando(true);
    try {
      await enviarRegistro(prepararRegistro(registro));
    } catch {
      setFallo('No se ha podido enviar. Comprueba tu conexión y vuelve a intentarlo.');
      setEnviando(false);
      return;
    }
    router.dismissTo('/');
    router.push('/apuntado');
    reiniciar();
  };

  return (
    <Pantalla refDesplazamiento={desplazamiento}>
      <Stack.Screen options={{ title: 'Quiero limpiar' }} />
      <BotonVolver />
      <View>
        <Texto tipo="titulo">Quiero limpiar</Texto>
        <Texto>Paso 2 de 2</Texto>
      </View>

      <View onLayout={anotar('horario')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿Qué días puedes?</Texto>
          <View onLayout={anotar('dias')} style={estilos.grupo}>
            <MensajeError>{errores.dias}</MensajeError>
            <OpcionesVarias
              opciones={diasSemana}
              elegidas={registro.dias}
              onChange={(dias) => cambiar({ dias })}
            />
          </View>
          <Texto tipo="subtitulo">¿A qué horas?</Texto>
          <View onLayout={anotar('franjas')} style={estilos.grupo}>
            <MensajeError>{errores.franjas}</MensajeError>
            <OpcionesVarias
              opciones={franjas}
              elegidas={registro.franjas}
              onChange={(v) => cambiar({ franjas: v })}
            />
          </View>
        </Tarjeta>
      </View>

      <View onLayout={anotar('experiencia')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿Qué experiencia tienes?</Texto>
          <MensajeError>{errores.experiencia}</MensajeError>
          <Opciones
            opciones={experiencias}
            elegida={registro.experiencia}
            onChange={(experiencia) => cambiar({ experiencia })}
          />
        </Tarjeta>
      </View>

      <View onLayout={anotar('trabajos')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿Qué quieres hacer?</Texto>
          <Texto>Puedes elegir varias.</Texto>
          <MensajeError>{errores.trabajos}</MensajeError>
          <OpcionesVarias
            opciones={trabajos}
            elegidas={registro.trabajos}
            onChange={(v) => cambiar({ trabajos: v })}
          />
        </Tarjeta>
      </View>

      {registro.forma !== 'ninguna' && (
        <View onLayout={anotar('precio')}>
          <Tarjeta>
            <CampoTexto
              etiqueta="Tu precio por hora, en euros (opcional)"
              placeholder="18,50"
              keyboardType="decimal-pad"
              maxLength={8}
              {...campoPrecio}
            />
          </Tarjeta>
        </View>
      )}

      <Tarjeta>
        <Casilla
          marcada={mayor}
          texto="Soy mayor de 18 años"
          onChange={(v) => {
            setMayor(v);
            setFallo('');
          }}
        />
        <Casilla
          marcada={acepta}
          texto="Acepto la política de privacidad"
          onChange={(v) => {
            setAcepta(v);
            setFallo('');
          }}
        />
        <Boton
          texto="Leer la política de privacidad"
          variante="secundario"
          onPress={() => router.push('/privacidad')}
        />
        <MensajeError>{fallo}</MensajeError>
        <AvisoPrueba tipo="registro" />
        <Boton texto={enviando ? 'Enviando…' : 'Apuntarme'} onPress={apuntarme} />
      </Tarjeta>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  grupo: { gap: espacio.pequeno },
});
