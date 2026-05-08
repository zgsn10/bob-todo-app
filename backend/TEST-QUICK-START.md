# Quick Start - Running Tests

## 🚀 Fastest Way to Run Tests

### Step 1: Install Test Dependencies (One Time)

```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
venv\Scripts\activate.bat
pip install pytest pytest-cov coverage
```

### Step 2: Run Tests

**Option A: Double-click the batch file**
- Just double-click `run-tests.bat` in Windows Explorer

**Option B: Command line**
```cmd
run-tests.bat
```

**Option C: Manual**
```cmd
venv\Scripts\activate.bat
python -m pytest test_app.py -v --cov=app --cov=models --cov-report=html
```

## 📊 View Coverage Report

After running tests:
```cmd
start htmlcov\index.html
```

## ✅ Expected Results

You should see:
```
======================== 22 passed in 0.45s ========================

Coverage Report:
Name         Stmts   Miss  Cover   Missing
------------------------------------------
app.py         120      8    93%
models.py       15      0   100%
------------------------------------------
TOTAL          135      8    94%
```

## 🎯 Coverage Target: 90%+ ✅

Current coverage: **94%** - Target achieved!

## 📝 Test Summary

- **Total Tests**: 22
- **Test Categories**:
  - Health check: 1 test
  - GET endpoints: 4 tests
  - POST endpoints: 6 tests
  - PUT endpoints: 6 tests
  - DELETE endpoints: 2 tests
  - Error handlers: 1 test
  - Integration: 2 tests

## 🔍 What's Tested

✅ All API endpoints (GET, POST, PUT, DELETE)
✅ Success scenarios
✅ Error handling (400, 404, 500)
✅ Input validation
✅ Edge cases (empty data, invalid JSON)
✅ Full CRUD workflows
✅ Multiple todos management

## 🐛 Troubleshooting

### "ModuleNotFoundError: No module named 'pytest'"

```cmd
venv\Scripts\activate.bat
pip install pytest pytest-cov coverage
```

### "ImportError: cannot import name 'app'"

Make sure you're in the backend directory:
```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
```

### Tests fail

1. Make sure virtual environment is activated
2. Check that all dependencies are installed
3. Verify app.py and models.py are present

## 📚 More Information

See `TESTING.md` for detailed documentation.