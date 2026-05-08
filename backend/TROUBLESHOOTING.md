# Troubleshooting - Toegang Geweigerd Error

## Probleem: "Toegang geweigerd" bij pip install

Je krijgt deze error omdat je in de **verkeerde directory** bent:
```
C:\Windows\System32\front-end\labs
```

Dit is een systeem directory met speciale permissies.

## Oplossing

### Stap 1: Sluit de huidige PowerShell/Terminal

### Stap 2: Open een NIEUWE PowerShell window

**Belangrijk:** Open PowerShell NIET als Administrator, maar als normale gebruiker.

### Stap 3: Navigeer naar de JUISTE backend directory

```powershell
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
```

### Stap 4: Controleer waar je bent

```powershell
pwd
```

Je zou moeten zien:
```
Path
----
C:\Users\Ezgi.Esen\Downloads\todo-app\backend
```

### Stap 5: Maak virtual environment (als je dit nog niet hebt gedaan)

```powershell
python -m venv venv
```

### Stap 6: Activeer virtual environment

```powershell
.\venv\Scripts\Activate.ps1
```

Je ziet nu `(venv)` voor je prompt:
```
(venv) C:\Users\Ezgi.Esen\Downloads\todo-app\backend>
```

### Stap 7: Installeer dependencies (pip upgrade is optioneel)

```powershell
# Je kunt pip upgrade overslaan als het problemen geeft
pip install -r requirements.txt
```

### Stap 8: Start de applicatie

```powershell
python app.py
```

## Alternatieve Methode - Via VS Code Terminal

1. **Open VS Code**

2. **Open de backend folder:**
   - File → Open Folder
   - Selecteer: `C:\Users\Ezgi.Esen\Downloads\todo-app\backend`

3. **Open een nieuwe terminal in VS Code:**
   - Terminal → New Terminal (of Ctrl+Shift+`)
   - De terminal opent automatisch in de juiste directory!

4. **Maak virtual environment:**
   ```powershell
   python -m venv venv
   ```

5. **Activeer virtual environment:**
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```

6. **Installeer dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

7. **Start de app:**
   ```powershell
   python app.py
   ```

## Waarom gebeurt dit?

- `C:\Windows\System32` is een beschermde Windows systeem directory
- Je hebt geen schrijfrechten in deze directory
- De virtual environment moet in de **project directory** staan, niet in System32

## Verificatie Checklist

✅ Je bent in de juiste directory: `C:\Users\Ezgi.Esen\Downloads\todo-app\backend`
✅ Je ziet `(venv)` in je prompt na activatie
✅ `pip install` werkt zonder "Toegang geweigerd" error
✅ `python app.py` start de Flask server

## Als het nog steeds niet werkt

### Optie 1: Gebruik --user flag (niet aanbevolen voor venv)

```powershell
pip install --user -r requirements.txt
```

### Optie 2: Maak een nieuwe virtual environment

```powershell
# Verwijder oude venv
Remove-Item -Recurse -Force venv

# Maak nieuwe
python -m venv venv

# Activeer
.\venv\Scripts\Activate.ps1

# Installeer
pip install -r requirements.txt
```

### Optie 3: Gebruik Python's -m flag

```powershell
python -m pip install -r requirements.txt
```

## Execution Policy Error?

Als je deze error krijgt bij het activeren van venv:
```
.\venv\Scripts\Activate.ps1 : File cannot be loaded because running scripts is disabled
```

Voer dit uit (eenmalig):
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Snelle Test

Na succesvolle installatie, test of alles werkt:

```powershell
# Controleer of Flask is geïnstalleerd
python -c "import flask; print(flask.__version__)"

# Start de app
python app.py
```

Je zou moeten zien:
```
 * Running on http://0.0.0.0:5000
```

## Belangrijkste Tip

**Werk ALTIJD vanuit de project directory, NOOIT vanuit System32!**

Gebruik altijd:
```powershell
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
```

Voor je begint met werken.