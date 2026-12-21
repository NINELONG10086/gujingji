@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
if not exist "%~dp0node.exe" (
  echo node.exe was not found. Please extract the whole package again.
  pause
  exit /b 1
)
if not exist "%~dp0server.mjs" (
  echo server.mjs was not found. Please extract the whole package again.
  pause
  exit /b 1
)
if not exist "%~dp0app\index.html" (
  echo app\index.html was not found. Please extract the whole package again.
  pause
  exit /b 1
)
"%~dp0node.exe" "%~dp0server.mjs"
if errorlevel 1 (
  echo.
  echo The game could not start. Please check the message above.
  pause
)
endlocal
