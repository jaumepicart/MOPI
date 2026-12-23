import { router, Stack } from 'expo-router';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { BotonGrande } from '../componentes/BotonGrande';
import { EtiquetaPrueba } from '../componentes/EtiquetaPrueba';
import { Logo } from '../componentes/Logo';
import { Pantalla } from '../componentes/Pantalla';
import { Texto } from '../componentes/Texto';
import { modoPrueba } from '../config/prueba';
import { colores, espacio } from '../config/tema';

export default function Inicio() {
  const { width, height } = useWindowDimensions();
  const ordenador = width >= 700; // pantalla ancha: botones uno al lado del otro
  const compacto = height < 700; // móvil pequeño: todo un poco más pequeño

  return (
    <Pantalla anchoMaximo={ordenador ? 760 : 520}>
      <Stack.Screen options={{ title: 'Mopi' }} />
      <View style={[estilos.bloque, ordenador && estilos.centrado]}>
        <Logo ancho={compacto ? 130 : 180} />
        {modoPrueba && <EtiquetaPrueba />}
        <Texto tipo="titulo" style={[estilos.titulo, compacto && estilos.tituloCompacto]}>
          ¿Qué quieres hacer?
        </Texto>
        <View style={[estilos.botones, ordenador ? estilos.enFila : estilos.enColumna]}>
          <BotonGrande
            icono="casa"
            titulo="Necesito limpieza"
            frase={'Para mi casa, mi negocio\u00a0o\u00a0un\u00a0evento'}
            color={colores.marino}
            compacto={compacto}
            alineadoArriba={ordenador}
            onPress={() => router.push('/necesito-limpieza')}
          />
          <BotonGrande
            icono="escoba"
            titulo="Quiero limpiar"
            frase="Apúntate gratis y te avisamos"
            color={colores.rojo}
            compacto={compacto}
            alineadoArriba={ordenador}
            onPress={() => router.push('/quiero-limpiar')}
          />
        </View>
      </View>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  bloque: { flexGrow: 1, gap: espacio.medio },
  centrado: { justifyContent: 'center', gap: espacio.grande },
  titulo: { textAlign: 'center' },
  tituloCompacto: { fontSize: 27 },
  botones: { gap: espacio.medio },
  // En el móvil llenan el alto libre; en el ordenador tienen un alto fijo.
  enColumna: { flexGrow: 1 },
  enFila: { flexDirection: 'row', height: 320 },
});
