# Import Errors Oplossen - Setup Instructies

## Probleem
Je ziet import errors in VS Code voor `models` en `database` modules. Dit is normaal omdat de Python dependencies nog niet geïnstalleerd zijn.

## Oplossing - Volg deze stappen:

### Optie 1: Automatische Setup (Aanbevolen)

1. **Open PowerShell in de backend directory:**
   ```powershell
   cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
   ```

2. **Voer het setup script uit:**
   ```powershell
   .\setup.ps1
   ```

   Als je een execution policy error krijgt, voer dan eerst dit uit:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

### Optie 2: Handmatige Setup

1. **Open PowerShell in de backend directory:**
   ```powershell
   cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
   ```

2. **Maak een virtual environment:**
   ```powershell
   python -m venv venv
   ```

3. **Activeer de virtual environment:**
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```

   Je ziet nu `(venv)` voor je prompt.

4. **Installeer de dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

5. **Selecteer de Python interpreter in VS Code:**
   - Druk op `Ctrl+Shift+P`
   - Type: "Python: Select Interpreter"
   - Kies: `.\venv\Scripts\python.exe`

## Na de Setup

### De applicatie starten:

1. **Zorg dat de virtual environment actief is:**
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```

2. **Start de Flask server:**
   ```powershell
   python app.py
   ```

3. **De API is nu beschikbaar op:**
   ```
   http://localhost:5000
   ```

### Test de API:

Open een browser en ga naar:
```
http://localhost:5000/api/health
```

Je zou moeten zien:
```json
{
  "success": true,
  "message": "API is running"
}
```

## Import Errors in VS Code Oplossen

Als je nog steeds import errors ziet na de setup:

1. **Herlaad VS Code:**
   - Druk op `Ctrl+Shift+P`
   - Type: "Developer: Reload Window"

2. **Controleer de Python interpreter:**
   - Klik rechtsonder in VS Code op de Python versie
   - Selecteer de interpreter in `.\venv\Scripts\python.exe`

3. **Installeer Python extension:**
   - Ga naar Extensions (Ctrl+Shift+X)
   - Zoek naar "Python" van Microsoft
   - Installeer als je dit nog niet hebt

## Veelvoorkomende Problemen

### "python is not recognized"
- Installeer Python van https://www.python.org/
- Zorg dat "Add Python to PATH" aangevinkt is tijdens installatie

### "Execution policy" error
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Port 5000 is al in gebruik
Wijzig de port in `app.py` regel 197:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

## Verificatie

Als alles correct is geïnstalleerd:

1. Virtual environment is actief (je ziet `(venv)` in de prompt)
2. `python app.py` start zonder errors
3. Je kunt http://localhost:5000/api/health bereiken
4. Import errors zijn verdwenen in VS Code

## Hulp Nodig?

Controleer de volgende bestanden:
- `README.md` - Volledige documentatie
- `requirements.txt` - Lijst van dependencies
- `app.py` - Main applicatie bestand

De import errors zijn **normaal** totdat je de virtual environment hebt geactiveerd en de dependencies hebt geïnstalleerd!