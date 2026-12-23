import { createContext, ReactNode, useContext, useState } from 'react';
import { Registro, registroVacio } from '../logica/registro';

// Guarda lo escrito en "Quiero limpiar" para que no se pierda al moverse por la app.
function useEstadoRegistro() {
  const [registro, setRegistro] = useState<Registro>(registroVacio);
  // Las dos casillas empiezan sin marcar.
  const [mayor, setMayor] = useState(false);
  const [acepta, setAcepta] = useState(false);
  const cambiar = (cambios: Partial<Registro>) =>
    setRegistro((antes) => ({ ...antes, ...cambios }));
  const reiniciar = () => {
    setRegistro(registroVacio);
    setMayor(false);
    setAcepta(false);
  };
  return { registro, cambiar, mayor, setMayor, acepta, setAcepta, reiniciar };
}

const Contexto = createContext<ReturnType<typeof useEstadoRegistro> | null>(null);

export function ProveedorRegistro({ children }: { children: ReactNode }) {
  return <Contexto.Provider value={useEstadoRegistro()}>{children}</Contexto.Provider>;
}

export function useRegistro() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error('Falta ProveedorRegistro');
  return valor;
}
