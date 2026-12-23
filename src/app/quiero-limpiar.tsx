import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Boton } from '../componentes/Boton';
import { BotonVolver } from '../componentes/BotonVolver';
import { CampoTexto } from '../componentes/CampoTexto';
import { MensajeError } from '../componentes/MensajeError';
import { Opciones } from '../componentes/Opciones';
import { OpcionesVarias } from '../componentes/OpcionesVarias';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';
import { useCampos } from '../componentes/useCampos';
import { distritos, formasDeTrabajar, zonas } from '../config/registro';
import { colores, espacio } from '../config/tema';
import { useRegistro } from '../estado/registro';
import { CampoRegistro, erroresDelPaso } from '../logica/registro';

// En qué tarjeta está cada campo, para poder llevar a la persona hasta él.
const tarjetaDe: Partial<Record<CampoRegistro, string>> = {
  forma: 'forma',
  empresa: 'datosEmpresa',
  plantilla: 'datosEmpresa',
  nombre: 'contacto',
  telefono: 'contacto',
  zonas: 'zonas',
  otraZona: 'zonas',
};

type CampoEscrito = 'empresa' | 'plantilla' | 'nombre' | 'telefono' | 'otraZona';

export default function QuieroLimpiar() {
  const { registro, cambiar } = useRegistro();
  const { desplazamiento, anotar, registrar, irA } = useCampos();
  const [revisado, setRevisado] = useState(false);

  const errores = revisado ? erroresDelPaso(registro, 1) : {};
  const fallo =
    Object.keys(errores).length > 0 ? 'Faltan datos. Revisa lo que está marcado en rojo.' : '';
  const distritosMarcados = distritos.every((d) => registro.zonas.includes(d));

  const campo = (nombre: CampoEscrito) => ({
    value: registro[nombre],
    onChangeText: (texto: string) => cambiar({ [nombre]: texto }),
    error: errores[nombre],
    alColocar: anotar(nombre),
    refCampo: registrar(nombre),
  });

  const continuar = () => {
    setRevisado(true);
    const primero = Object.keys(erroresDelPaso(registro, 1))[0] as CampoRegistro | undefined;
    if (primero) {
      irA(tarjetaDe[primero]!, primero);
      return;
    }
    router.push('/quiero-limpiar-horario');
  };

  // Marca los 10 distritos; si ya están todos, los quita.
  const todaBarcelona = () => {
    const otras = registro.zonas.filter((z) => !distritos.includes(z));
    cambiar({ zonas: distritosMarcados ? otras : [...distritos, ...otras] });
  };

  return (
    <Pantalla refDesplazamiento={desplazamiento}>
      <Stack.Screen options={{ title: 'Quiero limpiar' }} />
      <BotonVolver />
      <View>
        <Texto tipo="titulo">Quiero limpiar</Texto>
        <Texto>Paso 1 de 2</Texto>
      </View>

      <View onLayout={anotar('forma')}>
        <Tarjeta>
          <Texto tipo="subtitulo">¿Cómo trabajas?</Texto>
          <MensajeError>{errores.forma}</MensajeError>
          <Opciones
            opciones={formasDeTrabajar}
            elegida={registro.forma}
            onChange={(forma) => cambiar({ forma })}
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
      {registro.forma === '' && <Boton texto="Continuar" onPress={continuar} />}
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
            <Tarjeta style={estilos.tarjetaZonas}>
              <Texto tipo="subtitulo">¿En qué zonas?</Texto>
              <Texto>Puedes elegir varias.</Texto>
              <MensajeError>{errores.zonas}</MensajeError>
              <Boton
                texto={distritosMarcados ? '✓ Toda Barcelona' : 'Toda Barcelona'}
                variante={distritosMarcados ? 'principal' : 'secundario'}
                onPress={todaBarcelona}
              />
              <OpcionesVarias
                opciones={zonas}
                elegidas={registro.zonas}
                onChange={(v) => cambiar({ zonas: v })}
                dosColumnas
              />
              {registro.zonas.includes('Otra zona') && (
                <CampoTexto etiqueta="¿Qué otra zona?" maxLength={100} {...campo('otraZona')} />
              )}
            </Tarjeta>
          </View>

          <Boton texto="Continuar" onPress={continuar} />
          <MensajeError>{fallo}</MensajeError>
        </>
      )}
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  tarjetaZonas: { paddingHorizontal: espacio.medio - 4 },
  nota: {
    borderWidth: 3,
    borderColor: colores.marino,
    borderRadius: 20,
    padding: espacio.medio,
  },
});
