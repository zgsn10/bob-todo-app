@echo off
REM Setup script for Command Prompt (No PowerShell issues!)
REM This script works without execution policy problems

echo ========================================
echo Todo App Backend Setup (CMD Version)
echo ========================================
echo.

REM Navigate to script directory
cd /d "%~dp0"

echo Current directory: %CD%
echo.

REM Check Python
echo Checking Python installation...
python --version
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)
echo.

REM Remove old venv if exists
if exist "venv\" (
    echo Removing old virtual environment...
    rmdir /s /q venv
    echo.
)

REM Create virtual environment
echo Creating virtual environment...
python -m venv venv
if errorlevel 1 (
    echo ERROR: Failed to create virtual environment
    pause
    exit /b 1
)
echo Virtual environment created successfully!
echo.

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat
echo.

REM Install packages
echo Installing Flask...
python -m pip install Flask==3.0.0
if errorlevel 1 (
    echo WARNING: Flask installation had issues
)
echo.

echo Installing Flask-CORS...
python -m pip install Flask-CORS==4.0.0
if errorlevel 1 (
    echo WARNING: Flask-CORS installation had issues
)
echo.

echo Installing Flask-SQLAlchemy...
python -m pip install Flask-SQLAlchemy==3.1.1
if errorlevel 1 (
    echo WARNING: Flask-SQLAlchemy installation had issues
)
echo.

echo Installing test dependencies...
python -m pip install pytest==7.4.3
python -m pip install pytest-cov==4.1.0
python -m pip install coverage==7.3.2
echo.

REM Verify installation
echo Verifying installation...
python -c "import flask; print('Flask: OK')"
python -c "import flask_cors; print('Flask-CORS: OK')"
python -c "import flask_sqlalchemy; print('Flask-SQLAlchemy: OK')"
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the server:
echo   1. Run: venv\Scripts\activate.bat
echo   2. Run: python app.py
echo.
echo Or simply run: run-server.bat
echo.

set /p start="Start the server now? (Y/N): "
if /i "%start%"=="Y" (
    echo.
    echo Starting Flask server...
    echo.
    python app.py
)

pause

@REM Made with Bob
