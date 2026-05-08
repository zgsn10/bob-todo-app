# Execution Policy Error - OPLOSSING

## Het Probleem
```
.\venv\Scripts\Activate.ps1 cannot be loaded because running scripts is disabled on this system
```

Dit is een Windows PowerShell security setting.

## ✅ DE OPLOSSING (Kies één optie):

### OPTIE 1: Eenmalige Fix (AANBEVOLEN)

Voer dit commando **één keer** uit in PowerShell:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Typ `Y` en druk Enter.

Dan kun je normaal verder:
```powershell
.\venv\Scripts\Activate.ps1
python -m pip install Flask==3.0.0
python -m pip install Flask-CORS==4.0.0
python -m pip install Flask-SQLAlchemy==3.1.1
python app.py
```

### OPTIE 2: Bypass voor deze sessie (Tijdelijk)

```powershell
powershell -ExecutionPolicy Bypass -File .\venv\Scripts\Activate.ps1
```

### OPTIE 3: Gebruik Command Prompt in plaats van PowerShell (MAKKELIJKST!)

1. **Sluit PowerShell**
2. **Open Command Prompt (cmd.exe)**
3. **Voer uit:**

```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
python -m venv venv
venv\Scripts\activate.bat
python -m pip install Flask==3.0.0
python -m pip install Flask-CORS==4.0.0
python -m pip install Flask-SQLAlchemy==3.1.1
python app.py
```

Let op: In Command Prompt gebruik je `activate.bat` in plaats van `Activate.ps1`!

### OPTIE 4: Gebruik VS Code Terminal (BESTE OPTIE!)

VS Code terminal heeft vaak minder restrictieve policies:

1. **Open VS Code**
2. **File → Open Folder**
3. **Selecteer:** `C:\Users\Ezgi.Esen\Downloads\todo-app\backend`
4. **Open Terminal** (Ctrl+Shift+`)
5. **Als het PowerShell is, probeer:**

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\venv\Scripts\Activate.ps1
```

6. **Of switch naar Command Prompt in VS Code:**
   - Klik op het dropdown menu naast het + icoon in terminal
   - Selecteer "Command Prompt"
   - Gebruik dan `venv\Scripts\activate.bat`

## Volledige Stappen (Command Prompt - MEEST BETROUWBAAR):

```cmd
REM 1. Ga naar backend directory
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend

REM 2. Maak virtual environment
python -m venv venv

REM 3. Activeer (let op: .bat in plaats van .ps1!)
venv\Scripts\activate.bat

REM 4. Je ziet nu (venv) voor je prompt

REM 5. Installeer packages
python -m pip install Flask==3.0.0
python -m pip install Flask-CORS==4.0.0
python -m pip install Flask-SQLAlchemy==3.1.1

REM 6. Test installatie
python -c "import flask; print('Flask OK')"

REM 7. Start de server
python app.py
```

## Verificatie

Als alles werkt zie je:

```
(venv) C:\Users\Ezgi.Esen\Downloads\todo-app\backend>python app.py
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://0.0.0.0:5000
```

Open browser: http://localhost:5000/api/health

## Wat is Execution Policy?

Windows PowerShell heeft security policies die voorkomen dat scripts worden uitgevoerd. Dit is normaal gedrag.

**RemoteSigned** betekent:
- Lokale scripts kunnen worden uitgevoerd
- Gedownloade scripts moeten gesigneerd zijn
- Dit is veilig voor development

## Nog Steeds Problemen?

### Als Set-ExecutionPolicy niet werkt:

Je hebt mogelijk geen admin rechten. Gebruik dan **Command Prompt** (optie 3) in plaats van PowerShell.

### Als Command Prompt ook niet werkt:

Installeer packages zonder virtual environment:

```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
python -m pip install --user Flask==3.0.0
python -m pip install --user Flask-CORS==4.0.0
python -m pip install --user Flask-SQLAlchemy==3.1.1
python app.py
```

## Samenvatting

**Beste oplossing:** Gebruik **Command Prompt** in plaats van PowerShell!

1. Open Command Prompt (cmd.exe)
2. `cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend`
3. `python -m venv venv`
4. `venv\Scripts\activate.bat` (niet .ps1!)
5. `python -m pip install Flask Flask-CORS Flask-SQLAlchemy`
6. `python app.py`

Klaar! 🎉