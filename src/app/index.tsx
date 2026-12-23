import { useState } from 'react';
import { Boton } from '../componentes/Boton';
import { Logo } from '../componentes/Logo';
import { Pantalla } from '../componentes/Pantalla';
import { Tarjeta } from '../componentes/Tarjeta';
import { Texto } from '../componentes/Texto';

// Pantalla provisional para revisar el diseño.
// En la parte 2 la cambiamos por la pantalla de inicio de verdad.
export default function Muestra() {
  const [pulsaciones, setPulsaciones] = useState(0);

  return (
    <Pantalla>
      <Logo />
      <Tarjeta>
        <Texto tipo="titulo">Así se verá Mopi</Texto>
        <Texto>Letra grande, formas redondas y botones fáciles de pulsar.</Texto>
        <Boton texto="Botón principal" onPress={() => setPulsaciones((n) => n + 1)} />
        <Boton
          texto="Botón secundario"
          variante="secundario"
          onPress={() => setPulsaciones((n) => n + 1)}
        />
        <Texto>Has pulsado {pulsaciones} {pulsaciones === 1 ? 'vez' : 'veces'}.</Texto>
      </Tarjeta>
    </Pantalla>
  );
}
