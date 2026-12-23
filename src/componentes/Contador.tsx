import { StyleSheet, View } from 'react-native';
import { espacio } from '../config/tema';
import { BotonRedondo } from './BotonRedondo';
import { Texto } from './Texto';

type Props = {
  nombre: string;
  valor: number;
  min: number;
  max: number;
  onChange: (valor: number) => void;
};

// Una fila "Personas  − 1 +".
export function Contador({ nombre, valor, min, max, onChange }: Props) {
  const enFrase = nombre.toLowerCase();
  return (
    <View style={estilos.fila}>
      <Texto tipo="subtitulo" style={estilos.nombre}>
        {nombre}
      </Texto>
      {/* Si no caben al lado del nombre, los botones bajan a otra línea. */}
      <View style={estilos.controles}>
        <BotonRedondo
          signo="−"
          etiqueta={`Quitar ${enFrase}`}
          desactivado={valor <= min}
          onPress={() => onChange(Math.max(min, valor - 1))}
        />
        <Texto tipo="titulo" style={estilos.valor} testID={`valor-${enFrase}`}>
          {valor}
        </Texto>
        <BotonRedondo
          signo="+"
          etiqueta={`Añadir ${enFrase}`}
          desactivado={valor >= max}
          onPress={() => onChange(Math.min(max, valor + 1))}
        />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: espacio.pequeno },
  controles: { flexDirection: 'row', alignItems: 'center', gap: espacio.pequeno, marginLeft: 'auto' },
  nombre: { flexGrow: 1, flexBasis: 120, fontSize: 20 },
  valor: { minWidth: 44, textAlign: 'center' },
});
