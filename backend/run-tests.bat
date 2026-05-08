@echo off
REM Run unit tests with coverage report

cd /d "%~dp0"

if not exist "venv\" (
    echo ERROR: Virtual environment not found!
    echo Please run setup-cmd.bat first
    pause
    exit /b 1
)

echo ========================================
echo Running Unit Tests with Coverage
echo ========================================
echo.

call venv\Scripts\activate.bat

echo Running tests...
echo.

REM Run tests with unittest
python -m pytest test_app.py -v

echo.
echo ========================================
echo Generating Coverage Report
echo ========================================
echo.

REM Run tests with coverage
python -m pytest test_app.py --cov=app --cov=models --cov-report=term-missing --cov-report=html

echo.
echo Coverage report generated in htmlcov/index.html
echo.

pause

@REM Made with Bob
