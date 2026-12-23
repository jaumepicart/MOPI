import { Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Pantalla } from '../componentes/Pantalla';
import { SelectorEstado } from '../componentes/SelectorEstado';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';
import { colores, espacio, fuentes, redondeo } from '../config/tema';
import { Estado, personasEjemplo, solicitudesEjemplo } from '../datos/ejemplos';
import { fechaLarga } from '../logica/fecha';
import { calcularPrecio, enEuros } from '../logica/precio';

// MUESTRA del panel privado, con datos inventados. No tiene contraseña porque
// no hay nada que proteger. Se abre escribiendo /panel al final de la dirección.
export default function Panel() {
  const [lista, setLista] = useState<'solicitudes' | 'personas'>('solicitudes');
  // Los cambios de estado solo duran mientras la página está abierta.
  const [cambios, setCambios] = useState<Record<string, Estado>>({});
  const cambiar = (id: string) => (estado: Estado) => setCambios((c) => ({ ...c, [id]: estado }));

  return (
    <Pantalla anchoMaximo={640}>
      <Stack.Screen options={{ title: 'Panel de muestra' }} />
      <Texto tipo="titulo">Panel de Mopi</Texto>

      <View style={estilos.aviso} accessibilityRole="alert">
        <Texto tipo="subtitulo" style={estilos.centro}>
          Datos de ejemplo
        </Texto>
        <Texto style={estilos.centro}>
          Todo es inventado. Los cambios no se guardan.
        </Texto>
      </View>

      <View style={estilos.pestanas} accessibilityRole="tablist">
        {(
          [
            ['solicitudes', `Solicitudes (${solicitudesEjemplo.length})`],
            ['personas', `Personas (${personasEjemplo.length})`],
          ] as const
        ).map(([valor, texto]) => (
          <Pressable
            key={valor}
            accessibilityRole="tab"
            accessibilityState={{ selected: lista === valor }}
            aria-selected={lista === valor}
            onPress={() => setLista(valor)}
            style={[estilos.pestana, lista === valor && estilos.elegida]}
          >
            <Text style={[estilos.textoPestana, lista === valor && estilos.textoElegido]}>
              {texto}
            </Text>
          </Pressable>
        ))}
      </View>

      {lista === 'solicitudes' &&
        solicitudesEjemplo.map((s) => (
          <Tarjeta key={s.id}>
            <Texto tipo="subtitulo">{s.nombre}</Texto>
            <Texto style={estilos.fuerte}>
              {s.tipo === 'evento' ? 'Evento' : 'Mi espacio'}, {s.metros} m² ·{' '}
              {enEuros(calcularPrecio(s.tipo, s).total)}
            </Texto>
            <Texto>{s.descripcion}</Texto>
            <Texto>
              {s.personas} {s.personas === 1 ? 'persona' : 'personas'}, {s.horas} horas al día,{' '}
              {s.dias} {s.dias === 1 ? 'día' : 'días'}
            </Texto>
            <Texto>{fechaLarga(s.fecha)}</Texto>
            <Texto>
              {s.direccion}
              {'\n'}
              {s.telefono}
            </Texto>
            <SelectorEstado
              nombre={s.nombre}
              estado={cambios[s.id] ?? s.estado}
              onChange={cambiar(s.id)}
            />
          </Tarjeta>
        ))}

      {lista === 'personas' &&
        personasEjemplo.map((p) => (
          <Tarjeta key={p.id}>
            <Texto tipo="subtitulo">{p.nombre}</Texto>
            <Texto style={estilos.fuerte}>{p.forma}</Texto>
            <Texto>{p.zonas}</Texto>
            <Texto>{p.disponibilidad}</Texto>
            <Texto>{p.detalle}</Texto>
            <Texto>{p.telefono}</Texto>
            <SelectorEstado
              nombre={p.nombre}
              estado={cambios[p.id] ?? p.estado}
              onChange={cambiar(p.id)}
            />
          </Tarjeta>
        ))}
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  aviso: {
    backgroundColor: colores.blanco,
    borderWidth: 4,
    borderStyle: 'dashed',
    borderColor: colores.rojo,
    borderRadius: redondeo.tarjeta,
    padding: espacio.medio,
  },
  centro: { textAlign: 'center' },
  fuerte: { fontFamily: fuentes.fuerte },
  pestanas: {
    flexDirection: 'row',
    backgroundColor: colores.blanco,
    borderRadius: redondeo.tarjeta,
    padding: 6,
    gap: 6,
  },
  pestana: {
    flex: 1,
    minHeight: 56,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  elegida: { backgroundColor: colores.marino },
  textoPestana: {
    color: colores.marino,
    fontFamily: fuentes.fuerte,
    fontSize: 18,
    textAlign: 'center',
  },
  textoElegido: { color: colores.blanco },
});
