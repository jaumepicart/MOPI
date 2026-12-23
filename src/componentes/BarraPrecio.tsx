import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { tarifas } from '../config/tarifas';
import { colores, espacio, fuentes, redondeo } from '../config/tema';
import { enEuros } from '../logica/precio';
import { Boton } from './Boton';
import { Texto } from './Texto';

type Props = {
  precio: { base: number; iva: number; total: number };
  onContinuar: () => void;
};

// Barra fija de abajo: el total con IVA siempre a la vista.
export function BarraPrecio({ precio, onContinuar }: Props) {
  // En móviles estrechos el precio va encima del botón, para que no se parta.
  const estrecho = useWindowDimensions().width < 360;

  return (
    <View style={estilos.barra}>
      <View style={estilos.contenido}>
        <View style={estrecho ? estilos.apilado : estilos.fila}>
          <View style={estrecho ? estilos.cifrasEnLinea : estilos.cifras}>
            <Texto style={estilos.total} testID="total">
              {enEuros(precio.total)}
            </Texto>
            <Texto style={estilos.pequeno}>
              {enEuros(precio.base)} + {`${tarifas.iva}\u00a0%\u00a0de\u00a0IVA`}
            </Texto>
          </View>
          <Boton texto="Continuar" onPress={onContinuar} />
        </View>
        <Texto style={estilos.pequeno}>
          Precio estimado, te lo confirmamos antes
        </Texto>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: {
    backgroundColor: colores.blanco,
    borderTopLeftRadius: redondeo.tarjeta,
    borderTopRightRadius: redondeo.tarjeta,
    paddingHorizontal: espacio.grande,
    paddingVertical: espacio.medio,
    boxShadow: '0px -4px 16px rgba(29, 43, 107, 0.18)',
    alignItems: 'center',
  },
  contenido: { width: '100%', maxWidth: 520, gap: espacio.pequeno },
  fila: { flexDirection: 'row', alignItems: 'center', gap: espacio.medio },
  apilado: { gap: espacio.pequeno },
  cifras: { flex: 1 },
  cifrasEnLinea: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  total: { fontFamily: fuentes.fuerte, fontSize: 36, lineHeight: 42 },
  pequeno: { fontSize: 16, lineHeight: 22 },
});
