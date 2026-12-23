import { Tipo } from '../config/limpieza';
import { Formulario } from '../estado/solicitud';
import { Datos } from '../logica/validar';

export type Solicitud = Formulario & Datos & { tipo: Tipo; total: number };

// ATENCIÓN: todavía NO guarda ni envía nada.
// En la parte 6 esta función guardará la solicitud en Supabase.
export async function enviarSolicitud(_solicitud: Solicitud): Promise<void> {}
