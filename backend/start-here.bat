@echo off
echo ========================================
echo Todo App Backend - Quick Start
echo ========================================
echo.

REM Navigate to the correct directory
cd /d "%~dp0"

echo Current directory: %CD%
echo.

REM Check if venv exists
if exist "venv\" (
    echo Virtual environment found!
    echo.
    echo Activating virtual environment...
    call venv\Scripts\activate.bat
    echo.
    echo Starting Flask server...
    python app.py
) else (
    echo Virtual environment not found!
    echo.
    echo Creating virtual environment...
    python -m venv venv
    echo.
    echo Activating virtual environment...
    call venv\Scripts\activate.bat
    echo.
    echo Installing dependencies (this may take a minute)...
    python -m pip install --upgrade pip
    python -m pip install -r requirements.txt
    echo.
    if errorlevel 1 (
        echo.
        echo ERROR: Failed to install dependencies!
        echo Trying alternative method...
        python -m pip install Flask==3.0.0
        python -m pip install Flask-CORS==4.0.0
        python -m pip install Flask-SQLAlchemy==3.1.1
    )
    echo.
    echo Setup complete! Starting Flask server...
    python app.py
)

pause

@REM Made with Bob
