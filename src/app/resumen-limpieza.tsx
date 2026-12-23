import { Redirect, router, Stack } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AvisoPrueba } from '../componentes/AvisoPrueba';
import { Boton } from '../componentes/Boton';
import { BotonVolver } from '../componentes/BotonVolver';
import { Casilla } from '../componentes/Casilla';
import { MensajeError } from '../componentes/MensajeError';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';
import { pestanas } from '../config/limpieza';
import { productos, repartos } from '../config/opciones';
import { tarifas } from '../config/tarifas';
import { fuentes } from '../config/tema';
import { enviarSolicitud } from '../datos/enviarSolicitud';
import { useSolicitud } from '../estado/solicitud';
import { fechaLarga, horaTexto } from '../logica/fecha';
import { calcularPrecio, enEuros } from '../logica/precio';
import { limpiarTelefono, revisarDatos } from '../logica/validar';

const cuantos = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export default function ResumenLimpieza() {
  const { tipo, formulario, datos, reiniciar } = useSolicitud();
  const [acepta, setAcepta] = useState(false);
  const [fallo, setFallo] = useState('');
  const [enviando, setEnviando] = useState(false);
  // Solo se comprueba al entrar: si falta algo, volvemos a los datos.
  const [incompleto] = useState(
    () =>
      !formulario.descripcion.trim() ||
      Object.keys(revisarDatos(datos, formulario.dias)).length > 0,
  );
  if (incompleto) return <Redirect href="/datos-limpieza" />;

  const precio = calcularPrecio(tipo, formulario);
  const texto = <T extends string>(lista: readonly { valor: T; texto: string }[], v: string) =>
    lista.find((o) => o.valor === v)?.texto;

  const enviar = async () => {
    if (enviando) return; // evita que se envíe dos veces
    if (!acepta) {
      setFallo('Para enviar, marca la casilla de la política de privacidad.');
      return;
    }
    if (Object.keys(revisarDatos(datos, formulario.dias)).length > 0) {
      setFallo('La fecha ya no es válida o falta algún dato. Pulsa Volver y revísalo.');
      return;
    }
    setEnviando(true);
    try {
      await enviarSolicitud({
        ...formulario,
        ...datos,
        reparto: formulario.dias > 1 ? datos.reparto : '',
        telefono: limpiarTelefono(datos.telefono)!,
        tipo,
        total: precio.total,
      });
    } catch {
      setFallo('No se ha podido enviar. Comprueba tu conexión y vuelve a intentarlo.');
      setEnviando(false);
      return;
    }
    // Quitamos el formulario del historial para que no se envíe otra vez.
    router.dismissTo('/');
    router.push('/solicitud-enviada');
    reiniciar();
  };

  return (
    <Pantalla>
      <Stack.Screen options={{ title: 'Resumen' }} />
      <BotonVolver />
      <Texto tipo="titulo">Revisa tu solicitud</Texto>
      <AvisoPrueba />

      <Tarjeta>
        <Texto tipo="subtitulo">Qué</Texto>
        <Texto style={estilos.fuerte}>
          {pestanas.find((p) => p.tipo === tipo)!.nombre}, {formulario.metros} m²
        </Texto>
        <Texto>{formulario.descripcion.trim()}</Texto>
        <Texto>
          {cuantos(formulario.personas, 'persona', 'personas')},{' '}
          {cuantos(formulario.horas, 'hora', 'horas')} al día,{' '}
          {cuantos(formulario.dias, 'día', 'días')}
        </Texto>
        <Texto>Productos de limpieza: {texto(productos, datos.productos)}</Texto>
      </Tarjeta>

      <Tarjeta>
        <Texto tipo="subtitulo">Cuándo</Texto>
        <Texto>
          {formulario.dias > 1 ? 'Primer día: ' : ''}
          {fechaLarga(datos.fecha)}, a las {horaTexto(datos.hora!, datos.minutos)}
        </Texto>
        {formulario.dias > 1 && <Texto>Reparto: {texto(repartos, datos.reparto)}</Texto>}
      </Tarjeta>

      <Tarjeta>
        <Texto tipo="subtitulo">Dónde</Texto>
        <Texto>
          {[datos.calle, datos.piso].map((t) => t.trim()).filter(Boolean).join(', ')}
          {'\n'}
          {datos.cp.trim()} {datos.poblacion.trim()}
        </Texto>
        <Texto>
          {datos.nombre.trim()}, {datos.telefono.trim()}
        </Texto>
      </Tarjeta>

      <Tarjeta>
        <Texto tipo="subtitulo">Precio con IVA</Texto>
        <Texto style={estilos.total} testID="total-resumen">
          {enEuros(precio.total)}
        </Texto>
        <Texto>
          {enEuros(precio.base)} + {tarifas.iva} % de IVA. Precio estimado, te lo confirmamos antes.
        </Texto>
      </Tarjeta>

      <View style={estilos.corregir}>
        <Boton texto="Corregir" variante="secundario" onPress={() => router.dismissTo('/datos-limpieza')} />
      </View>

      <Tarjeta>
        <Casilla
          marcada={acepta}
          texto="Acepto la política de privacidad"
          onChange={(v) => {
            setAcepta(v);
            setFallo('');
          }}
        />
        <View>
          <Boton
            texto="Leer la política de privacidad"
            variante="secundario"
            onPress={() => router.push('/privacidad')}
          />
        </View>
        <MensajeError>{fallo}</MensajeError>
        <AvisoPrueba />
        <Boton texto={enviando ? 'Enviando…' : 'Enviar solicitud'} onPress={enviar} />
        <Texto style={estilos.centro}>Sin compromiso. No pagas nada ahora.</Texto>
      </Tarjeta>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  corregir: { width: '100%' },
  centro: { textAlign: 'center' },
  fuerte: { fontFamily: fuentes.fuerte },
  total: { fontFamily: fuentes.fuerte, fontSize: 44, lineHeight: 52 },
});
