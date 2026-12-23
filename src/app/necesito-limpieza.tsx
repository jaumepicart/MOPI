import { router, Stack } from 'expo-router';
import { useRef, useState } from 'react';
import { ScrollViewInstance, StyleSheet, TextInput, TextInputInstance, View } from 'react-native';
import { BarraPrecio } from '../componentes/BarraPrecio';
import { BotonVolver } from '../componentes/BotonVolver';
import { Contador } from '../componentes/Contador';
import { Pantalla } from '../componentes/Pantalla';
import { Pestanas } from '../componentes/Pestanas';
import { SelectorMetros } from '../componentes/SelectorMetros';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';
import { limites, metros, pestanas } from '../config/limpieza';
import { colores, espacio, fuentes, letra } from '../config/tema';
import { useSolicitud } from '../estado/solicitud';
import { avisoPocasHoras, calcularPrecio } from '../logica/precio';

export default function NecesitoLimpieza() {
  const { tipo, setTipo, formulario, cambiar } = useSolicitud();
  const [faltaTexto, setFaltaTexto] = useState(false);
  const desplazamiento = useRef<ScrollViewInstance>(null);
  const campo = useRef<TextInputInstance>(null);
  const alturaCampo = useRef(0);

  const precio = calcularPrecio(tipo, formulario);
  const aviso = avisoPocasHoras(formulario.metros, formulario.personas, formulario.horas);
  const { ejemplo } = pestanas.find((p) => p.tipo === tipo)!;
  const mostrarError = faltaTexto && !formulario.descripcion.trim();

  const continuar = () => {
    if (!formulario.descripcion.trim()) {
      // Avisamos y llevamos a la persona hasta el campo que falta.
      setFaltaTexto(true);
      desplazamiento.current?.scrollTo({ y: alturaCampo.current, animated: true });
      campo.current?.focus();
      return;
    }
    router.push('/datos-limpieza');
  };

  return (
    <Pantalla
      refDesplazamiento={desplazamiento}
      pie={<BarraPrecio precio={precio} onContinuar={continuar} />}
    >
      <Stack.Screen options={{ title: 'Necesito limpieza' }} />
      <BotonVolver />
      <Texto tipo="titulo">Necesito limpieza</Texto>
      <Pestanas
        activa={tipo}
        onChange={(nuevo) => {
          setTipo(nuevo);
          setFaltaTexto(false);
        }}
      />

      <View onLayout={(e) => (alturaCampo.current = e.nativeEvent.layout.y)}>
        <Tarjeta style={mostrarError && estilos.tarjetaConError}>
          <Texto tipo="subtitulo">Explícanos qué necesitas</Texto>
          {mostrarError && (
            <Texto style={estilos.error} accessibilityRole="alert">
              Falta la explicación. Escribe aquí qué necesitas para continuar.
            </Texto>
          )}
          <TextInput
            ref={campo}
            style={[estilos.campo, mostrarError && estilos.campoConError]}
            value={formulario.descripcion}
            onChangeText={(descripcion) => cambiar({ descripcion })}
            placeholder={ejemplo}
            placeholderTextColor="#6B6F80"
            multiline
            maxLength={1000}
            accessibilityLabel="Explícanos qué necesitas"
          />
        </Tarjeta>
      </View>

      <Tarjeta>
        <SelectorMetros
          valor={formulario.metros}
          {...metros[tipo]}
          onChange={(m) => cambiar({ metros: m })}
        />
      </Tarjeta>

      <Tarjeta style={estilos.contadores}>
        <Contador
          nombre="Personas"
          valor={formulario.personas}
          {...limites.personas}
          onChange={(personas) => cambiar({ personas })}
        />
        <Contador
          nombre="Horas al día"
          valor={formulario.horas}
          {...limites.horas}
          onChange={(horas) => cambiar({ horas })}
        />
        <Contador
          nombre="Días"
          valor={formulario.dias}
          {...limites.dias}
          onChange={(dias) => cambiar({ dias })}
        />
      </Tarjeta>

      {aviso && (
        <Tarjeta style={estilos.aviso}>
          <Texto tipo="subtitulo">Puede que falte tiempo</Texto>
          <Texto>{aviso}</Texto>
          <Texto>Puedes continuar igualmente: lo revisamos contigo.</Texto>
        </Tarjeta>
      )}
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  campo: {
    minHeight: 150,
    borderWidth: 2,
    borderColor: colores.marino,
    borderRadius: 20,
    padding: espacio.medio,
    fontFamily: fuentes.normal,
    fontSize: letra.normal,
    color: colores.marino,
    textAlignVertical: 'top',
    outlineColor: colores.marino,
  },
  tarjetaConError: { borderWidth: 4, borderColor: colores.rojo },
  campoConError: { borderColor: colores.rojo, outlineColor: colores.rojo },
  error: { color: colores.rojo, fontFamily: fuentes.fuerte },
  contadores: { gap: espacio.grande, paddingHorizontal: espacio.medio },
  aviso: { borderWidth: 4, borderColor: colores.marino, gap: espacio.pequeno },
});
