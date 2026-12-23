import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colores, espacio } from '../config/tema';

// El "marco" de cada pantalla: fondo amarillo, margen y desplazamiento.
// En un ordenador, el contenido se queda centrado y no se estira.
export function Pantalla({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={estilos.fondo}>
      <ScrollView contentContainerStyle={estilos.centro} keyboardShouldPersistTaps="handled">
        <View style={estilos.contenido}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: colores.amarillo },
  centro: { flexGrow: 1, alignItems: 'center', padding: espacio.grande },
  contenido: { width: '100%', maxWidth: 520, gap: espacio.grande },
});
