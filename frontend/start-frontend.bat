@echo off
REM Quick start script for frontend

echo ========================================
echo Todo App Frontend - Quick Start
echo ========================================
echo.

cd /d "%~dp0"

echo Current directory: %CD%
echo.

echo IMPORTANT: Make sure the backend is running first!
echo Backend should be at: http://localhost:5000
echo.

set /p choice="How do you want to run the frontend? (1=Browser, 2=HTTP Server): "

if "%choice%"=="1" (
    echo.
    echo Opening in default browser...
    start index.html
    echo.
    echo Frontend opened in browser!
    echo If the backend is running, you should see the app.
) else if "%choice%"=="2" (
    echo.
    echo Starting HTTP server on port 8000...
    echo.
    echo Open your browser to: http://localhost:8000
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
) else (
    echo Invalid choice. Please run again and choose 1 or 2.
)

pause

@REM Made with Bob
