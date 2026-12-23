import Slider from '@react-native-community/slider';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { colores, espacio, fuentes } from '../config/tema';
import { BotonRedondo } from './BotonRedondo';
import { Texto } from './Texto';

type Props = {
  valor: number;
  min: number;
  max: number;
  paso: number;
  onChange: (valor: number) => void;
};

// Metros cuadrados: número grande, botones − y + y una barra para deslizar.
export function SelectorMetros({ valor, min, max, paso, onChange }: Props) {
  // En móviles estrechos el número va en su propia línea para que quepa.
  const estrecho = useWindowDimensions().width < 360;
  const numero = (
    <Texto style={estilos.numero} testID="valor-metros">
      {valor} m²
    </Texto>
  );

  return (
    <View style={estilos.caja}>
      <Texto tipo="subtitulo">¿Cuántos metros?</Texto>
      {estrecho && numero}
      <View style={estilos.fila}>
        <BotonRedondo
          signo="−"
          etiqueta="Quitar metros"
          desactivado={valor <= min}
          onPress={() => onChange(Math.max(min, valor - paso))}
        />
        {!estrecho && numero}
        <BotonRedondo
          signo="+"
          etiqueta="Añadir metros"
          desactivado={valor >= max}
          onPress={() => onChange(Math.min(max, valor + paso))}
        />
      </View>
      <Slider
        style={estilos.barra}
        value={valor}
        minimumValue={min}
        maximumValue={max}
        step={paso}
        onValueChange={(v) => onChange(Math.round(v))}
        minimumTrackTintColor={colores.marino}
        maximumTrackTintColor="#C9CDDD"
        thumbTintColor={colores.rojo}
        accessibilityLabel="Metros cuadrados"
        // Estas dos opciones solo existen en la web: hacen la barra más fácil de agarrar.
        {...{ trackHeight: 10, thumbStyle: { width: 32, height: 32, borderRadius: 16 } }}
      />
      <View style={estilos.extremos}>
        <Texto>{min} m²</Texto>
        <Texto>{max} m²</Texto>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { gap: espacio.medio },
  fila: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  numero: { fontFamily: fuentes.fuerte, fontSize: 44, lineHeight: 52, textAlign: 'center' },
  barra: { width: '100%', height: 44 },
  extremos: { flexDirection: 'row', justifyContent: 'space-between' },
});
