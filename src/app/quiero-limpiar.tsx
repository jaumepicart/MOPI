import { router, Stack } from 'expo-router';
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
import {
  diasSemana,
  experiencias,
  formasDeTrabajar,
  franjas,
  trabajos,
  zonas,
} from '../config/registro';
import { colores, espacio } from '../config/tema';
import { enviarRegistro } from '../datos/enviarRegistro';
import { useRegistro } from '../estado/registro';
import { CampoRegistro, prepararRegistro, revisarRegistro } from '../logica/registro';

// En qué tarjeta está cada campo, para poder llevar a la persona hasta él.
const tarjetaDe: Record<CampoRegistro, string> = {
  forma: 'forma',
  empresa: 'datosEmpresa',
  plantilla: 'datosEmpresa',
  nombre: 'contacto',
  telefono: 'contacto',
  zonas: 'zonas',
  dias: 'horario',
  franjas: 'horario',
  experiencia: 'experiencia',
  trabajos: 'trabajos',
  precioHora: 'precio',
};

type CampoEscrito = 'empresa' | 'plantilla' | 'nombre' | 'telefono' | 'precioHora';

export default function QuieroLimpiar() {
  const { registro, cambiar, reiniciar } = useRegistro();
  const { desplazamiento, anotar, registrar, irA } = useCampos();
  const [revisado, setRevisado] = useState(false);
  const [mayor, setMayor] = useState(false);
  const [acepta, setAcepta] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [fallo, setFallo] = useState('');

  const errores = revisado ? revisarRegistro(registro) : {};

  const campo = (nombre: CampoEscrito) => ({
    value: registro[nombre],
    onChangeText: (texto: string) => cambiar({ [nombre]: texto }),
    error: errores[nombre],
    alColocar: anotar(nombre),
    refCampo: registrar(nombre),
  });

  const apuntarme = async () => {
    if (enviando) return;
    setRevisado(true);
    const primero = Object.keys(revisarRegistro(registro))[0] as CampoRegistro | undefined;
    if (primero) {
      setFallo('Faltan datos. Revisa lo que está marcado en rojo.');
      irA(tarjetaDe[primero], primero);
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
      <Texto tipo="titulo">Quiero limpiar</Texto>

      <View onLayout={anotar('forma')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿Cómo trabajas?</Texto>
          <MensajeError>{errores.forma}</MensajeError>
          <Opciones
            opciones={formasDeTrabajar}
            elegida={registro.forma}
            onChange={(forma) => {
              cambiar({ forma });
              setFallo('');
            }}
          />
          {registro.forma === 'ninguna' && (
            <View style={estilos.nota}>
              <Texto>
                Puedes apuntarte igual. Antes de cualquier servicio te explicamos quién te
                contrataría.
              </Texto>
            </View>
          )}
        </Tarjeta>
      </View>

      {/* El resto aparece cuando ya sabemos cómo trabaja. */}
      {registro.forma === '' && <Boton texto="Apuntarme" onPress={apuntarme} />}
      {registro.forma !== '' && (
        <>
          {registro.forma === 'empresa' && (
            <View onLayout={anotar('datosEmpresa')}>
              <Tarjeta>
                <Texto tipo="subtitulo">Tu empresa</Texto>
                <CampoTexto etiqueta="Nombre de la empresa" {...campo('empresa')} />
                <CampoTexto
                  etiqueta="¿Cuántas personas sois?"
                  keyboardType="number-pad"
                  maxLength={4}
                  {...campo('plantilla')}
                />
              </Tarjeta>
            </View>
          )}

          <View onLayout={anotar('contacto')}>
            <Tarjeta>
              <Texto tipo="subtitulo">Tus datos de contacto</Texto>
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

          <View onLayout={anotar('zonas')}>
            <Tarjeta>
              <Texto tipo="subtitulo">¿En qué zonas?</Texto>
              <Texto>Puedes elegir varias.</Texto>
              <MensajeError>{errores.zonas}</MensajeError>
              <OpcionesVarias
                opciones={zonas}
                elegidas={registro.zonas}
                onChange={(v) => cambiar({ zonas: v })}
              />
            </Tarjeta>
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
                  {...campo('precioHora')}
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
            <AvisoPrueba />
            <Boton texto={enviando ? 'Enviando…' : 'Apuntarme'} onPress={apuntarme} />
          </Tarjeta>
        </>
      )}
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  grupo: { gap: espacio.pequeno },
  nota: {
    borderWidth: 3,
    borderColor: colores.marino,
    borderRadius: 20,
    padding: espacio.medio,
  },
});
