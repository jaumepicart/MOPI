# Mopi

App que conecta a quien necesita una limpieza en Barcelona con personas y empresas que limpian.
Hecha con Expo (React Native y TypeScript). Funciona en iPhone, Android y web.

## Cómo arrancarla

```bash
npm install
```

```bash
npm run web
```

## Dónde está cada cosa

- `src/app/`: las pantallas. Cada archivo es una pantalla.
- `src/componentes/`: piezas que se reutilizan (botón, tarjeta, logo...).
- `src/config/`: ajustes fáciles de cambiar.
  - `tarifas.ts`: **los precios y el IVA**.
  - `limpieza.ts`: límites, valores iniciales y ejemplos del formulario.
  - `tema.ts`: colores y letra.
- `src/logica/`: cálculos, como el precio, y comprobaciones de fecha y teléfono.
- `src/datos/`: el envío de datos (todavía no guarda nada; llega con Supabase).
- `tests/`: comprobaciones automáticas (`npm test`).
- `assets/`: logos e iconos.

## Panel de muestra

Añade `/panel` al final de la dirección. Solo tiene datos inventados.

## Publicar la web

Cada vez que se sube algo a `main`, GitHub Actions publica la web en GitHub Pages,
sin el panel y pidiendo a los buscadores que no la muestren.

## Lo que falta

Está en [PENDIENTE.md](PENDIENTE.md).
