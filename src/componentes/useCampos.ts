import { useRef, useState } from 'react';
import { LayoutChangeEvent, ScrollViewInstance, TextInputInstance } from 'react-native';

// Para formularios largos: recuerda dónde está cada cosa
// y lleva a la persona hasta la primera que falte.
export function useCampos() {
  const desplazamiento = useRef<ScrollViewInstance>(null);
  const [entradas] = useState(() => new Map<string, TextInputInstance | null>());
  const [alturas] = useState(() => new Map<string, number>());

  /** Para `onLayout`: apunta la altura de una tarjeta o de un campo. */
  const anotar = (clave: string) => (e: LayoutChangeEvent) => {
    alturas.set(clave, e.nativeEvent.layout.y);
  };
  const registrar = (campo: string) => (e: TextInputInstance | null) => {
    entradas.set(campo, e);
  };
  const irA = (tarjeta: string, campo: string) => {
    const y = (alturas.get(tarjeta) ?? 0) + (campo === tarjeta ? 0 : (alturas.get(campo) ?? 0));
    desplazamiento.current?.scrollTo({ y, animated: true });
    entradas.get(campo)?.focus();
  };

  return { desplazamiento, anotar, registrar, irA };
}
