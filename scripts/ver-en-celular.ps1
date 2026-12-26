# Deja ver el blog local (puerto 3100) desde el wifi de casa. Lo corre Joaquin con doble clic en
# ver-en-celular.cmd. Solo TCP 3100, red privada y equipos de la misma red.
# Windows bloquea todo lo que entra a D:\node.exe en redes privadas y ese bloqueo le gana a cualquier
# permiso: la regla queda igual para todos los puertos menos el 3100 (blog) y el 5175 (demo de la app).
$ErrorActionPreference = 'Stop'
$node = 'D:\node.exe'
$nombre = 'Sponsorship blog 3100'
try {
  $bloqueos = @(Get-NetFirewallApplicationFilter -Program $node | Get-NetFirewallRule | Where-Object {
    $_.Direction -eq 'Inbound' -and $_.Action -eq 'Block' -and $_.Profile -eq 'Private' -and
    ($_ | Get-NetFirewallPortFilter).Protocol -eq 'TCP'
  })
  foreach ($r in $bloqueos) { Set-NetFirewallRule -Name $r.Name -LocalPort @('0-3099', '3101-5174', '5176-65535') }
  if (-not (Get-NetFirewallRule -DisplayName $nombre -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule -DisplayName $nombre -Direction Inbound -Action Allow -Protocol TCP -LocalPort 3100 `
      -Program $node -Profile Private -RemoteAddress LocalSubnet | Out-Null
  }
  Write-Host "Listo. Ya podes abrir el blog desde el celular." -ForegroundColor Green
} catch {
  Write-Host "No se pudo: $($_.Exception.Message)" -ForegroundColor Red
}
