import { createContext, ReactNode, useContext, useState } from 'react';
import { Tipo, valoresIniciales } from '../config/limpieza';
import { Datos } from '../logica/validar';

export type Formulario = {
  descripcion: string;
  metros: number;
  personas: number;
  horas: number;
  dias: number;
};

const datosVacios: Datos = {
  fecha: '',
  hora: null,
  minutos: 0,
  reparto: '',
  calle: '',
  piso: '',
  cp: '',
  poblacion: '',
  productos: '',
  nombre: '',
  telefono: '',
};

// Guarda lo que escribe la persona mientras se mueve por la app.
// Cada pestaña tiene sus propios datos, así no se pierde nada al cambiar.
function useEstadoSolicitud() {
  const [tipo, setTipo] = useState<Tipo>('espacio');
  const [formularios, setFormularios] = useState<Record<Tipo, Formulario>>(valoresIniciales);
  const [datos, setDatos] = useState<Datos>(datosVacios);

  const cambiar = (cambios: Partial<Formulario>) =>
    setFormularios((antes) => ({ ...antes, [tipo]: { ...antes[tipo], ...cambios } }));
  const cambiarDatos = (cambios: Partial<Datos>) =>
    setDatos((antes) => ({ ...antes, ...cambios }));
  const reiniciar = () => {
    setTipo('espacio');
    setFormularios(valoresIniciales);
    setDatos(datosVacios);
  };

  return { tipo, setTipo, formulario: formularios[tipo], cambiar, datos, cambiarDatos, reiniciar };
}

const Contexto = createContext<ReturnType<typeof useEstadoSolicitud> | null>(null);

export function ProveedorSolicitud({ children }: { children: ReactNode }) {
  return <Contexto.Provider value={useEstadoSolicitud()}>{children}</Contexto.Provider>;
}

export function useSolicitud() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error('Falta ProveedorSolicitud');
  return valor;
}
