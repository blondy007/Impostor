# Impostor

Juego social React/Vite. Trabaja desde la raíz con Node 24.22.3 y npm 11.19.1. Usa npm ci en un checkout nuevo y reutiliza el entorno si coincide el lock. Arranca con npm run dev en http://127.0.0.1:3000/ y detén con Ctrl+C. Consulta README para LAN privada.

- App.tsx coordina la partida, gameConfig.ts normaliza reglas, screens y components presentan los turnos. Conserva las reglas específicas y separa pruebas de cambios de juego.
- Usa solo partidas ficticias y sesiones independientes. No reveles roles, votos ni información de otros jugadores. Revisa privacidad, voto accesible, reinicio y móvil si afectan al cambio.
- npm run check -- Fast valida tipos y fixtures. Full incluye Fast, build y npm run test:browser sobre dist. Ejecuta Full una vez por SHA en CI limpia, sin duplicar Fast. Si falla una fase, aísla esa fase. No sustituyas cobertura funcional por compilación ni aceptación física por emulación.
- Mantén una única versión para revisión. Nunca publiques al probar. Separa Pages histórica, Oracle y validación. Comprueba disparadores y autorización antes de subir. No cambies infraestructura ni partidas existentes.
- [Linear Impostor](https://linear.app/blondy007/project/impostor-3b84225db650). Consulta solo la sección pertinente de GUIA-TRABAJO.md para pruebas, arquitectura o publicación.
