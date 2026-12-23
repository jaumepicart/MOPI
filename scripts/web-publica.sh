#!/bin/sh
# Prepara la web que se publica, en la carpeta dist/.
# OJO: borra el panel. Úsalo solo en GitHub Actions o en una copia del proyecto.
# Uso: sh scripts/web-publica.sh /MOPI
set -eu

# 1. El panel de muestra no se publica.
rm src/app/panel.tsx src/componentes/SelectorEstado.tsx src/datos/ejemplos.ts

# 2. La web vive en una subcarpeta (github.io/MOPI).
node -e '
  const fs = require("fs");
  const app = JSON.parse(fs.readFileSync("app.json"));
  app.expo.experiments.baseUrl = process.argv[1];
  fs.writeFileSync("app.json", JSON.stringify(app, null, 2));
' "$1"
npx expo export --platform web --clear --output-dir dist

# 3. Pedir a los buscadores que no la muestren.
sed -i 's|<head>|<head>\n    <meta name="robots" content="noindex, nofollow" />|' dist/index.html
grep -q 'content="noindex, nofollow"' dist/index.html

# 4. Para que recargar una pantalla interior funcione en GitHub Pages.
cp dist/index.html dist/404.html

# 5. Comprobar que no se ha colado nada del panel.
if grep -rqE 'Datos de ejemplo|Lucía Ejemplo|Panel de Mopi' dist; then
  echo "ERROR: la web contiene el panel"; exit 1
fi
