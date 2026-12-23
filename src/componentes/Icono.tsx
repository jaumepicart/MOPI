import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

// Dibujos de la colección Material Design Icons (licencia Apache 2.0).
// Solo guardamos los que usamos, así la app pesa menos.
const dibujos = {
  casa:
    'M2,12L12,3L22,12H19V20H5V12H2M12,18L12.72,17.34C15.3,15 17,13.46 17,11.57C17,10.03 15.79,8.82 14.25,8.82C13.38,8.82 12.55,9.23 12,9.87C11.45,9.23 10.62,8.82 9.75,8.82C8.21,8.82 7,10.03 7,11.57C7,13.46 8.7,15 11.28,17.34L12,18Z',
  escoba:
    'M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z',
  volver:
    'M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z',
} as const;

export type NombreIcono = keyof typeof dibujos;

type Props = { nombre: NombreIcono; tamano: number; color: string };

export function Icono({ nombre, tamano, color }: Props) {
  return (
    // La caja impide que el dibujo se aplaste cuando hay poco sitio.
    <View style={{ width: tamano, height: tamano, flexShrink: 0 }}>
      <Svg width={tamano} height={tamano} viewBox="0 0 24 24">
        <Path d={dibujos[nombre]} fill={color} />
      </Svg>
    </View>
  );
}
