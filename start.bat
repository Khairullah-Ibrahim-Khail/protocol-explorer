@echo off
chcp 65001 > nul
cd /d "%~dp0"
echo ========================================================
echo    Protocol Explorer - پښتو نسخه
echo    Protocol Explorer - Afghan Pashto Edition
echo ========================================================
echo.

where python >nul 2>nul
if %errorlevel% equ 0 (
    python serve.py
    goto end
)

echo Python ونه موندل شو؛ د Node.js په مرسته هڅه کېږي...
where npx >nul 2>nul
if %errorlevel% equ 0 (
    start http://localhost:8000
    npx --yes serve -l 8000
    goto end
)

echo تېروتنه: Python یا Node.js ونه موندل شو.
pause

:end
