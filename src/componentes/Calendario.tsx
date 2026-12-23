import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colores, fuentes } from '../config/tema';
import { aTexto, casillasDelMes, fechaLarga, manana, nombresMes } from '../logica/fecha';
import { BotonRedondo } from './BotonRedondo';
import { Texto } from './Texto';

type Props = { elegida: string; onChange: (fecha: string) => void };

// Calendario de un mes. Los días de hoy hacia atrás no se pueden pulsar.
export function Calendario({ elegida, onChange }: Props) {
  const primero = manana();
  const [mesVisto, setMesVisto] = useState(() => {
    const [a, m] = (elegida || aTexto(primero)).split('-').map(Number);
    return { anio: a, mes: m - 1 };
  });
  const { anio, mes } = mesVisto;
  // Cuántos meses hay desde el primero disponible: de 0 a 12.
  const distancia = (anio - primero.getFullYear()) * 12 + mes - primero.getMonth();

  const mover = (pasos: number) => {
    const otro = new Date(anio, mes + pasos, 1);
    setMesVisto({ anio: otro.getFullYear(), mes: otro.getMonth() });
  };

  return (
    <View style={estilos.caja}>
      <View style={estilos.cabecera}>
        <BotonRedondo signo="‹" etiqueta="Mes anterior" desactivado={distancia <= 0} onPress={() => mover(-1)} />
        <Texto style={estilos.mes}>
          {nombresMes[mes]} {anio}
        </Texto>
        <BotonRedondo signo="›" etiqueta="Mes siguiente" desactivado={distancia >= 12} onPress={() => mover(1)} />
      </View>

      <View style={estilos.rejilla}>
        {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => (
          <View key={d} style={estilos.celda}>
            <Text style={estilos.nombreDia}>{d}</Text>
          </View>
        ))}
        {casillasDelMes(anio, mes).map((fecha, i) => {
          if (!fecha) return <View key={`hueco-${i}`} style={estilos.celda} />;
          const texto = aTexto(fecha);
          const marcada = texto === elegida;
          const cerrada = texto < aTexto(primero);
          return (
            <View key={texto} style={estilos.celda}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={fechaLarga(texto)}
                accessibilityState={{ selected: marcada, disabled: cerrada }}
                disabled={cerrada}
                onPress={() => onChange(texto)}
                style={[estilos.dia, marcada && estilos.marcado]}
              >
                <Text
                  style={[estilos.numero, marcada && estilos.numeroMarcado, cerrada && estilos.cerrado]}
                >
                  {fecha.getDate()}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { gap: 12 },
  cabecera: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  mes: { fontFamily: fuentes.fuerte },
  rejilla: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -8 },
  celda: { width: `${100 / 7}%`, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  // Alto fijo de 44: el tamaño mínimo para acertar bien con el dedo.
  dia: {
    width: '100%',
    maxWidth: 48,
    height: 44,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  marcado: { backgroundColor: colores.marino },
  nombreDia: { color: colores.marino, fontFamily: fuentes.fuerte, fontSize: 16 },
  numero: { color: colores.marino, fontFamily: fuentes.fuerte, fontSize: 20 },
  numeroMarcado: { color: colores.blanco },
  cerrado: { opacity: 0.25 },
});
