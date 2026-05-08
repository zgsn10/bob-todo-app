@echo off
REM Quick script to run the Flask server
REM Use this after setup is complete

cd /d "%~dp0"

if not exist "venv\" (
    echo ERROR: Virtual environment not found!
    echo Please run setup-cmd.bat first
    pause
    exit /b 1
)

echo Starting Flask server...
echo.
call venv\Scripts\activate.bat
python app.py

pause

@REM Made with Bob
