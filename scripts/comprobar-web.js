// Comprueba la web ya publicada. Uso: node scripts/comprobar-web.js https://.../MOPI
const { chromium } = require('playwright');
const base = process.argv[2].replace(/\/$/, '');

function exige(condicion, texto) {
  if (!condicion) throw new Error('FALLO: ' + texto);
  console.log('OK: ' + texto);
}

(async () => {
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  const fallos = [];
  pagina.on('pageerror', (e) => fallos.push(e.message));
  pagina.on('response', (r) => {
    if (r.status() >= 400 && r.request().resourceType() !== 'document') fallos.push(r.url());
  });
  const ver = (texto) =>
    pagina.getByText(texto, { exact: true }).filter({ visible: true }).first().waitFor();
  const robots = () => pagina.locator('meta[name=robots]').getAttribute('content');

  const respuesta = await pagina.goto(base + '/', { waitUntil: 'networkidle' });
  exige(respuesta.status() === 200, 'el enlace responde');
  await ver('¿Qué quieres hacer?');
  await ver('Modo prueba');
  exige(true, 'la pantalla de inicio dice "Modo prueba"');
  exige((await robots()).includes('noindex'), 'pide no salir en buscadores');

  await pagina.getByRole('button', { name: /^Necesito limpieza/ }).click();
  await ver('Explícanos qué necesitas');
  await pagina.reload({ waitUntil: 'networkidle' });
  await ver('Explícanos qué necesitas');
  exige((await robots()).includes('noindex'), 'recargar una pantalla interior funciona');

  await pagina.goto(base + '/quiero-limpiar', { waitUntil: 'networkidle' });
  await ver('Paso 1 de 2');
  exige(true, '"Quiero limpiar" abre');

  for (const ruta of ['/panel', '/_sitemap']) {
    await pagina.goto(base + ruta, { waitUntil: 'networkidle' });
    await ver('Esta página no existe.');
    exige(true, ruta + ' no está publicado');
  }

  exige(fallos.length === 0, 'sin errores ni archivos que falten ' + fallos.join(' '));
  await navegador.close();
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
