# Alternative Setup Script - For Permission Issues
# Run this if the regular setup fails

Write-Host "=== Todo App Backend - Alternative Setup ===" -ForegroundColor Green
Write-Host ""

# Navigate to script directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

Write-Host "Current directory: $(Get-Location)" -ForegroundColor Cyan
Write-Host ""

# Check Python
Write-Host "Checking Python..." -ForegroundColor Yellow
try {
    $pythonVersion = python --version
    Write-Host "✓ $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Python not found!" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Remove old venv if exists
if (Test-Path "venv") {
    Write-Host "Removing old virtual environment..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force venv
}

# Create venv
Write-Host "Creating virtual environment..." -ForegroundColor Yellow
python -m venv venv

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to create venv" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Virtual environment created" -ForegroundColor Green
Write-Host ""

# Activate venv
Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& ".\venv\Scripts\Activate.ps1"

Write-Host ""

# Install packages one by one
Write-Host "Installing Flask..." -ForegroundColor Yellow
python -m pip install Flask==3.0.0

Write-Host ""
Write-Host "Installing Flask-CORS..." -ForegroundColor Yellow
python -m pip install Flask-CORS==4.0.0

Write-Host ""
Write-Host "Installing Flask-SQLAlchemy..." -ForegroundColor Yellow
python -m pip install Flask-SQLAlchemy==3.1.1

Write-Host ""

# Verify installation
Write-Host "Verifying installation..." -ForegroundColor Yellow
$flaskInstalled = python -c "import flask; print('OK')" 2>$null
$corsInstalled = python -c "import flask_cors; print('OK')" 2>$null
$sqlalchemyInstalled = python -c "import flask_sqlalchemy; print('OK')" 2>$null

if ($flaskInstalled -eq "OK" -and $corsInstalled -eq "OK" -and $sqlalchemyInstalled -eq "OK") {
    Write-Host "✓ All packages installed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "=== Setup Complete! ===" -ForegroundColor Green
    Write-Host ""
    Write-Host "To start the server:" -ForegroundColor Cyan
    Write-Host "  1. Activate venv: .\venv\Scripts\Activate.ps1" -ForegroundColor White
    Write-Host "  2. Run: python app.py" -ForegroundColor White
    Write-Host ""
    
    # Ask if user wants to start now
    $response = Read-Host "Start the server now? (y/n)"
    if ($response -eq "y" -or $response -eq "Y") {
        Write-Host ""
        Write-Host "Starting Flask server..." -ForegroundColor Green
        python app.py
    }
} else {
    Write-Host "✗ Some packages failed to install" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please try manual installation:" -ForegroundColor Yellow
    Write-Host "  .\venv\Scripts\Activate.ps1" -ForegroundColor White
    Write-Host "  python -m pip install Flask Flask-CORS Flask-SQLAlchemy" -ForegroundColor White
}

# Made with Bob
