import { prepararRegistro } from '../logica/registro';

// ATENCIÓN: todavía NO guarda ni envía nada.
// En la parte 6 esta función guardará el registro en Supabase.
export async function enviarRegistro(_registro: ReturnType<typeof prepararRegistro>): Promise<void> {}
