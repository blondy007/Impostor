# El Impostor

Juego local de deducción social en React y Vite. La partida vive en memoria en App.tsx. gameConfig.ts normaliza la configuración. Las pantallas manejan los turnos y el navegador guarda preferencias de tema. No hace falta una base de datos ni una cuenta.

## Arranque desde la raíz

Usa Node 24.22.3 (.node-version) con su npm 11.19.1. En un checkout nuevo o al cambiar el lock ejecuta:

~~~sh
npm ci --no-audit --no-fund
npm run dev
~~~

Abre http://127.0.0.1:3000/ y detén con Ctrl+C. Si el puerto está ocupado, Vite falla. Para comprobar el resultado compilado usa npm run build y npm run preview en http://127.0.0.1:4173/. BASE_PATH define el prefijo del build y vale / por defecto.

## Validación

- npm run check -- Fast comprueba versiones, TypeScript y fixtures de configuración, límites y voto privado.
- Para Full instala una vez el navegador del lock con node node_modules/playwright/cli.js install --only-shell chromium. En Windows puedes elegir Edge instalado mediante $env:QA_BROWSER='msedge' para un diagnóstico local.
- npm run check -- Full incluye Fast, build y el flujo de navegador con dos contextos efímeros a 390 × 844. La prueba bloquea peticiones externas, usa nombres ficticios y comprueba reparto por turnos, voto por consenso y nueva palabra. npm run test:browser repite solo esa fase sobre dist. No acredita voto individual completo, privacidad de todas las rutas ni uso físico.
- validate.yml lanza Full en un runner estándar limpio al subir a codex/qa-impostor-246. No repitas Fast ni Full para el mismo SHA y entorno. El log conserva el SHA de Git y el SHA-256 del listado ordenado de hashes de dist. No genera una entrega.

## Prueba física opcional en Windows

En una copia limpia sin datos reales, con PowerShell 7 y una sola Wi-Fi privada, ejecuta npm run preview:lan -- -InterfaceAlias "Wi-Fi". Reutiliza el diagnóstico de cimientos-local-v2. Si el perfil o la IPv4 privada no son inequívocos, detente. Solo se sirve el build estático. Usa la URL exacta impresa por Vite con puerto 4173 desde el PC y el móvil de la misma red. Usa una partida ficticia.

Comprueba Get-NetConnectionProfile y Get-NetTCPConnection -LocalPort 4173 -State Listen (dirección y OwningProcess), y prueba Invoke-WebRequest con esa URL. Si solo falla el móvil, revisa aislamiento de clientes y VPN sin cambiar firewall ni permisos. Ctrl+C en esa terminal detiene la prueba. Confirma que desaparece el listener. Registra por separado dispositivo, navegador, flujo y aceptación de Iván.

## Publicación separada

Pages histórica se activa en master y Oracle en oracle-production, también por despacho manual. Coolify sigue oracle-production. arm64-release.yml tiene su propia rama de seguridad. No uses esas ramas para validar. Publicar requiere autorización, CI verde del SHA y rollback verificado. Para deshacer esta adopción usa git revert sobre el commit de calidad en una rama aislada.

El contenedor de producción usa una cadena independiente (Node 22 Alpine y Nginx). Para una comprobación local autorizada usa docker build -t impostor . y docker run --rm -p 127.0.0.1:8080:80 impostor. Salud en /health.
