import { Ref } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputInstance,
  TextInputProps,
  View,
  ViewProps,
} from 'react-native';
import { colores, espacio, fuentes, letra } from '../config/tema';
import { MensajeError } from './MensajeError';
import { Texto } from './Texto';

type Props = TextInputProps & {
  etiqueta: string;
  error?: string;
  refCampo?: Ref<TextInputInstance>;
  alColocar?: ViewProps['onLayout'];
};

// Una casilla para escribir, con su nombre encima y el aviso si algo va mal.
export function CampoTexto({ etiqueta, error, refCampo, alColocar, ...resto }: Props) {
  return (
    <View style={estilos.caja} onLayout={alColocar}>
      <Texto style={estilos.etiqueta}>{etiqueta}</Texto>
      <MensajeError>{error}</MensajeError>
      <TextInput
        ref={refCampo}
        accessibilityLabel={etiqueta}
        placeholderTextColor="#6B6F80"
        style={[estilos.campo, error ? estilos.campoConError : null]}
        {...resto}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { gap: espacio.pequeno },
  etiqueta: { fontFamily: fuentes.fuerte },
  campo: {
    minHeight: 60,
    width: '100%',
    borderWidth: 2,
    borderColor: colores.marino,
    borderRadius: 20,
    paddingHorizontal: espacio.medio,
    fontFamily: fuentes.normal,
    fontSize: letra.normal,
    color: colores.marino,
    outlineColor: colores.marino,
  },
  campoConError: { borderColor: colores.rojo, borderWidth: 4, outlineColor: colores.rojo },
});
