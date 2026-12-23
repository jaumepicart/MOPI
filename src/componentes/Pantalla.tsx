import { ReactNode, Ref } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ScrollViewInstance,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colores, espacio } from '../config/tema';

type Props = {
  children: ReactNode;
  anchoMaximo?: number;
  /** Algo que se queda fijo abajo, como la barra del precio. */
  pie?: ReactNode;
  refDesplazamiento?: Ref<ScrollViewInstance>;
};

// El "marco" de cada pantalla: fondo amarillo, margen y desplazamiento.
// En un ordenador, el contenido se queda centrado y no se estira.
export function Pantalla({ children, anchoMaximo = 520, pie, refDesplazamiento }: Props) {
  return (
    <SafeAreaView style={estilos.fondo}>
      {/* Evita que el teclado del móvil tape lo que se escribe o el precio. */}
      <KeyboardAvoidingView
        style={estilos.flexible}
        behavior={Platform.OS === 'web' ? undefined : 'padding'}
      >
        <ScrollView
          ref={refDesplazamiento}
          contentContainerStyle={estilos.centro}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[estilos.contenido, { maxWidth: anchoMaximo }]}>{children}</View>
        </ScrollView>
        {pie}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: colores.amarillo },
  flexible: { flex: 1 },
  centro: { flexGrow: 1, alignItems: 'center', padding: espacio.grande },
  contenido: { width: '100%', flexGrow: 1, gap: espacio.grande },
});
