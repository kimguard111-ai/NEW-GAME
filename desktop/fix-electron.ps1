# Fix for "Electron failed to install correctly" (happens with very new Node.js versions):
# unpacks the already-downloaded Electron zip by hand. ASCII only on purpose (Windows PowerShell 5 misreads UTF-8 without BOM).
Set-Location $PSScriptRoot
$pt = 'node_modules\electron\path.txt'
if (Test-Path $pt) { exit 0 }
Write-Host 'Preparing Electron (first time only)...'
node node_modules\electron\install.js
if (Test-Path $pt) { exit 0 }
$v = (Get-Content 'node_modules\electron\package.json' -Raw | ConvertFrom-Json).version
$zip = Get-ChildItem -Recurse "$env:LOCALAPPDATA\electron\Cache" -Filter "electron-v$v-win32-x64.zip" -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $zip) { Write-Host 'Electron zip not found. Check your internet connection and run again.'; exit 1 }
Expand-Archive -Force $zip.FullName 'node_modules\electron\dist'
Set-Content -NoNewline -Path $pt -Value 'electron.exe'
Write-Host 'Done'
