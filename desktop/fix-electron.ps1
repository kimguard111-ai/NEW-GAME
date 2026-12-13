# Electron 실행 파일이 안 풀렸을 때(아주 최신 Node.js 에서 생김) 받아 둔 압축 파일을 직접 풀어 줌
Set-Location $PSScriptRoot
$pt = 'node_modules\electron\path.txt'
if (Test-Path $pt) { exit 0 }
Write-Host 'Electron 실행 파일을 준비합니다 (처음 한 번)...'
node node_modules\electron\install.js
if (Test-Path $pt) { exit 0 }
$v = (Get-Content 'node_modules\electron\package.json' -Raw | ConvertFrom-Json).version
$zip = Get-ChildItem -Recurse "$env:LOCALAPPDATA\electron\Cache" -Filter "electron-v$v-win32-x64.zip" -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $zip) { Write-Host 'Electron 압축 파일을 찾지 못했습니다. 인터넷 연결을 확인하고 다시 실행해 주세요.'; exit 1 }
Expand-Archive -Force $zip.FullName 'node_modules\electron\dist'
Set-Content -NoNewline -Path $pt -Value 'electron.exe'
Write-Host '준비 끝'
