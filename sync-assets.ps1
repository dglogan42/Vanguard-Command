$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location "$root\client"
npm.cmd run build
$www = "$root\android\app\src\main\assets\www"
if (Test-Path $www) { Remove-Item -Recurse -Force $www }
Copy-Item "$root\client\dist" $www -Recurse
Write-Output "Copied client/dist -> android/app/src/main/assets/www"
