import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colores, fuentes } from '../config/tema';
import { horaTexto } from '../logica/fecha';
import { Texto } from './Texto';

type Props = {
  hora: number | null;
  minutos: number;
  onChange: (cambios: { hora?: number; minutos?: number }) => void;
};

// Primero la hora (de 00 a 23, también de noche) y después los minutos.
export function SelectorHora({ hora, minutos, onChange }: Props) {
  // En móviles estrechos, 4 columnas para que las casillas no queden pequeñas.
  const anchoHora = useWindowDimensions().width < 360 ? '25%' : '16.66%';

  return (
    <View style={estilos.caja}>
      <View style={estilos.rejilla}>
        {Array.from({ length: 24 }, (_, h) => (
          <Casilla
            key={h}
            texto={String(h).padStart(2, '0')}
            etiqueta={`${h} horas`}
            marcada={h === hora}
            ancho={anchoHora}
            onPress={() => onChange({ hora: h })}
          />
        ))}
      </View>
      <Texto>Minutos</Texto>
      <View style={estilos.rejilla}>
        {[0, 15, 30, 45].map((m) => (
          <Casilla
            key={m}
            texto={`:${String(m).padStart(2, '0')}`}
            etiqueta={`${m} minutos`}
            marcada={m === minutos}
            ancho="25%"
            onPress={() => onChange({ minutos: m })}
          />
        ))}
      </View>
      {hora !== null && (
        <Texto style={estilos.elegida}>Empezamos a las {horaTexto(hora, minutos)}</Texto>
      )}
    </View>
  );
}

type PropsCasilla = {
  texto: string;
  etiqueta: string;
  marcada: boolean;
  ancho: `${number}%`;
  onPress: () => void;
};

function Casilla({ texto, etiqueta, marcada, ancho, onPress }: PropsCasilla) {
  return (
    <View style={[estilos.hueco, { width: ancho }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={etiqueta}
        accessibilityState={{ selected: marcada }}
        onPress={onPress}
        style={[estilos.casilla, marcada && estilos.marcada]}
      >
        <Text style={[estilos.texto, marcada && estilos.textoMarcado]}>{texto}</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { gap: 12 },
  rejilla: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  hueco: { padding: 4 },
  casilla: {
    minHeight: 48,
    borderRadius: 16,
    backgroundColor: '#EEF0F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  marcada: { backgroundColor: colores.marino },
  texto: { color: colores.marino, fontFamily: fuentes.fuerte, fontSize: 18 },
  textoMarcado: { color: colores.blanco },
  elegida: { fontFamily: fuentes.fuerte },
});
