@echo off
REM Pide permiso de administrador y abre solo el puerto 3100 en la red privada.
net session >nul 2>&1
if errorlevel 1 (
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0ver-en-celular.ps1"
pause
