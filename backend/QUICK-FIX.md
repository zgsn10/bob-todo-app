# SNELLE OPLOSSING - Toegang Geweigerd Error

## Het Probleem
Je krijgt "Toegang geweigerd" bij het installeren van packages, zelfs in de juiste directory.

## DE BESTE OPLOSSING (Kies één):

### ✅ OPTIE 1: Handmatige Installatie (MEEST BETROUWBAAR)

Open PowerShell in de backend directory en voer deze commando's één voor één uit:

```powershell
# 1. Ga naar de juiste directory
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend

# 2. Verwijder oude venv (als die bestaat)
Remove-Item -Recurse -Force venv -ErrorAction SilentlyContinue

# 3. Maak nieuwe venv
python -m venv venv

# 4. Activeer venv
.\venv\Scripts\Activate.ps1

# 5. Installeer packages één voor één
python -m pip install Flask==3.0.0
python -m pip install Flask-CORS==4.0.0
python -m pip install Flask-SQLAlchemy==3.1.1

# 6. Test of het werkt
python -c "import flask; print('Flask OK')"

# 7. Start de app
python app.py
```

### ✅ OPTIE 2: Via VS Code Terminal (AANBEVOLEN)

1. **Open VS Code**
2. **File → Open Folder**
3. **Selecteer:** `C:\Users\Ezgi.Esen\Downloads\todo-app\backend`
4. **Open Terminal** (Ctrl+Shift+`)
5. **Voer uit:**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install Flask==3.0.0
python -m pip install Flask-CORS==4.0.0
python -m pip install Flask-SQLAlchemy==3.1.1
python app.py
```

### ✅ OPTIE 3: Gebruik het alternatieve script

```powershell
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
.\setup-alternative.ps1
```

## Waarom krijg je deze error?

Mogelijke oorzaken:
1. **Antivirus software** blokkeert pip
2. **Windows Defender** scant de bestanden
3. **Oude venv** heeft lock files
4. **Permissie problemen** met de Python installatie

## Als het NOG STEEDS niet werkt:

### Laatste redmiddel - Installeer globaal (niet ideaal maar werkt):

```powershell
# Installeer packages globaal (zonder venv)
python -m pip install --user Flask==3.0.0
python -m pip install --user Flask-CORS==4.0.0
python -m pip install --user Flask-SQLAlchemy==3.1.1

# Start de app zonder venv
python app.py
```

## Verificatie

Na succesvolle installatie, test:

```powershell
# Test Flask
python -c "import flask; print('Flask:', flask.__version__)"

# Test Flask-CORS
python -c "import flask_cors; print('CORS: OK')"

# Test Flask-SQLAlchemy
python -c "import flask_sqlalchemy; print('SQLAlchemy: OK')"
```

Als alle drie "OK" of een versienummer tonen, werkt het!

## Start de Server

```powershell
python app.py
```

Je zou moeten zien:
```
 * Running on http://0.0.0.0:5000
```

Open browser: http://localhost:5000/api/health

## Nog Steeds Problemen?

### Check 1: Python versie
```powershell
python --version
```
Moet Python 3.8 of hoger zijn.

### Check 2: Pip versie
```powershell
python -m pip --version
```

### Check 3: Antivirus
Schakel tijdelijk je antivirus uit en probeer opnieuw.

### Check 4: Run als Administrator
Rechtsklik op PowerShell → "Run as Administrator" en probeer opnieuw.

## Contact

Als niets werkt, stuur me de exacte error message en ik help je verder!