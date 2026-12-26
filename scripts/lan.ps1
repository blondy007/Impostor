param([string]$InterfaceAlias = 'Wi-Fi')
$ErrorActionPreference = 'Stop'
$address = & "$PSScriptRoot/wifi-privada.ps1" -InterfaceAlias $InterfaceAlias
if (-not $address) { throw 'Wi-Fi privada sin verificar' }
if (Get-ChildItem -Force -Filter '.env*') { throw 'Usa un checkout de pruebas sin .env' }
if (Get-ChildItem Env: | Where-Object Name -Match '^(VITE_|BASE_PATH$)') { throw 'Elimina los overrides del entorno de prueba' }
npm.cmd run build
if ($LASTEXITCODE) { exit $LASTEXITCODE }
npm.cmd run preview -- --host $address --port 4173 --strictPort
exit $LASTEXITCODE
