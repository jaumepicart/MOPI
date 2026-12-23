# Pendiente

Mopi es, por ahora, un **prototipo**: no guarda ni envía nada.

## Parte 6: Supabase (aplazada)

No se ha creado ningún proyecto. Cuando se retome:

1. Confirmar de quién es la cuenta de Supabase que se va a usar, y el coste.
   No tocar, pausar ni borrar los proyectos que ya existen.
2. Proyecto nuevo "mopi" en una región de la Unión Europea.
3. Tablas de solicitudes y personas apuntadas, con RLS. Desde la app solo se puede enviar:
   nadie puede leer, cambiar ni borrar.
4. Validar los datos y calcular el precio también en el servidor.
5. Límite de envíos seguidos, contra el spam.
6. Guardar fecha y versión de la política de privacidad aceptada.
7. Ninguna clave secreta en el código ni en GitHub.
8. Si falla el envío: decirlo claro, no borrar lo escrito y no mostrar "recibida".
9. Probar con datos inventados y demostrar que alguien de fuera no puede leer nada.
10. Mantener el modo prueba hasta que estén el panel real y la política completa.

Código que habrá que cambiar: `src/datos/enviarSolicitud.ts`, `src/datos/enviarRegistro.ts`
y `src/config/prueba.ts`.

## Panel privado real

El panel de `/panel` es una **muestra con datos inventados**, sin contraseña.
El real necesita acceso con contraseña y leer los datos de Supabase.
No poner datos de verdad en la muestra.

## Antes de usarlo con clientes

- Rellenar y revisar la política de privacidad (`src/app/privacidad.tsx`).
- Probar en un iPhone y un Android reales.
- Revisar los avisos de seguridad de `npm audit`.
