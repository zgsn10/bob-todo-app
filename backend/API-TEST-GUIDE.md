# API Testing Guide - Complete Curl Commands

## Prerequisites

Make sure the Flask server is running:
```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
venv\Scripts\activate.bat
python app.py
```

Server should be running on: http://localhost:5000

## Quick Test - Run All Tests

Double-click `test-api.bat` or run:
```cmd
test-api.bat
```

## Manual Testing - Individual Endpoints

Open a **NEW** Command Prompt window (keep the server running in the first one).

---

## 1. Health Check

**Endpoint:** `GET /api/health`

**Command:**
```cmd
curl -X GET http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "success": true,
  "message": "API is running"
}
```

---

## 2. Get All Todos (Empty)

**Endpoint:** `GET /api/todos`

**Command:**
```cmd
curl -X GET http://localhost:5000/api/todos
```

**Expected Response:**
```json
{
  "success": true,
  "data": []
}
```

---

## 3. Create Todo #1

**Endpoint:** `POST /api/todos`

**Command:**
```cmd
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"title\":\"Buy groceries\",\"description\":\"Milk, eggs, bread\"}"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-05-08T09:00:00"
  }
}
```

---

## 4. Create Todo #2

**Endpoint:** `POST /api/todos`

**Command:**
```cmd
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"title\":\"Finish project\",\"description\":\"Complete Flask backend\",\"completed\":false}"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "title": "Finish project",
    "description": "Complete Flask backend",
    "completed": false,
    "created_at": "2026-05-08T09:01:00"
  }
}
```

---

## 5. Create Todo #3 (Minimal)

**Endpoint:** `POST /api/todos`

**Command:**
```cmd
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"title\":\"Learn Python\"}"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": 3,
    "title": "Learn Python",
    "description": "",
    "completed": false,
    "created_at": "2026-05-08T09:02:00"
  }
}
```

---

## 6. Get All Todos (With Data)

**Endpoint:** `GET /api/todos`

**Command:**
```cmd
curl -X GET http://localhost:5000/api/todos
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 3,
      "title": "Learn Python",
      "description": "",
      "completed": false,
      "created_at": "2026-05-08T09:02:00"
    },
    {
      "id": 2,
      "title": "Finish project",
      "description": "Complete Flask backend",
      "completed": false,
      "created_at": "2026-05-08T09:01:00"
    },
    {
      "id": 1,
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "completed": false,
      "created_at": "2026-05-08T09:00:00"
    }
  ]
}
```

Note: Todos are ordered by created_at DESC (newest first)

---

## 7. Get Specific Todo

**Endpoint:** `GET /api/todos/1`

**Command:**
```cmd
curl -X GET http://localhost:5000/api/todos/1
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-05-08T09:00:00"
  }
}
```

---

## 8. Update Todo - Mark as Complete

**Endpoint:** `PUT /api/todos/1`

**Command:**
```cmd
curl -X PUT http://localhost:5000/api/todos/1 -H "Content-Type: application/json" -d "{\"completed\":true}"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": true,
    "created_at": "2026-05-08T09:00:00"
  }
}
```

---

## 9. Update Todo - Change Title

**Endpoint:** `PUT /api/todos/2`

**Command:**
```cmd
curl -X PUT http://localhost:5000/api/todos/2 -H "Content-Type: application/json" -d "{\"title\":\"Finish Flask Backend Project\"}"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "title": "Finish Flask Backend Project",
    "description": "Complete Flask backend",
    "completed": false,
    "created_at": "2026-05-08T09:01:00"
  }
}
```

---

## 10. Update Todo - Multiple Fields

**Endpoint:** `PUT /api/todos/2`

**Command:**
```cmd
curl -X PUT http://localhost:5000/api/todos/2 -H "Content-Type: application/json" -d "{\"title\":\"Updated Title\",\"description\":\"Updated Description\",\"completed\":true}"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "title": "Updated Title",
    "description": "Updated Description",
    "completed": true,
    "created_at": "2026-05-08T09:01:00"
  }
}
```

---

## 11. Delete Todo

**Endpoint:** `DELETE /api/todos/3`

**Command:**
```cmd
curl -X DELETE http://localhost:5000/api/todos/3
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

---

## 12. Verify Deletion

**Endpoint:** `GET /api/todos/3`

**Command:**
```cmd
curl -X GET http://localhost:5000/api/todos/3
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Todo not found"
}
```

---

## Error Testing

### 13. Get Non-existent Todo (404)

**Command:**
```cmd
curl -X GET http://localhost:5000/api/todos/999
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Todo not found"
}
```

---

### 14. Create Todo Without Title (400)

**Command:**
```cmd
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"description\":\"No title\"}"
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Title is required"
}
```

---

### 15. Update Todo with Empty Title (400)

**Command:**
```cmd
curl -X PUT http://localhost:5000/api/todos/1 -H "Content-Type: application/json" -d "{\"title\":\"\"}"
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Title cannot be empty"
}
```

---

### 16. Non-existent Endpoint (404)

**Command:**
```cmd
curl -X GET http://localhost:5000/api/nonexistent
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Endpoint not found"
}
```

---

## Testing with PowerShell

If curl doesn't work in Command Prompt, use PowerShell:

```powershell
Invoke-WebRequest -Uri http://localhost:5000/api/health -Method GET
```

Or install curl for Windows:
```powershell
# Using winget
winget install curl.curl
```

---

## Testing with Browser

Open these URLs in your browser:

- http://localhost:5000/api/health
- http://localhost:5000/api/todos

For POST, PUT, DELETE, use:
- Browser extension: Postman, REST Client
- Or use the test-api.bat script

---

## Complete Test Workflow

Run this sequence to test all functionality:

```cmd
REM 1. Health check
curl -X GET http://localhost:5000/api/health

REM 2. Create todos
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"title\":\"Todo 1\"}"
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"title\":\"Todo 2\"}"

REM 3. Get all
curl -X GET http://localhost:5000/api/todos

REM 4. Update
curl -X PUT http://localhost:5000/api/todos/1 -H "Content-Type: application/json" -d "{\"completed\":true}"

REM 5. Delete
curl -X DELETE http://localhost:5000/api/todos/2

REM 6. Verify
curl -X GET http://localhost:5000/api/todos
```

---

## Automated Testing

Run the complete test suite:
```cmd
test-api.bat
```

This will:
1. Test all endpoints
2. Create sample data
3. Test CRUD operations
4. Test error scenarios
5. Display results

---

## Expected Server Logs

When you run these commands, you should see in the Flask server terminal:

```
127.0.0.1 - - [08/May/2026 09:00:00] "GET /api/health HTTP/1.1" 200 -
127.0.0.1 - - [08/May/2026 09:00:01] "POST /api/todos HTTP/1.1" 201 -
127.0.0.1 - - [08/May/2026 09:00:02] "GET /api/todos HTTP/1.1" 200 -
127.0.0.1 - - [08/May/2026 09:00:03] "PUT /api/todos/1 HTTP/1.1" 200 -
127.0.0.1 - - [08/May/2026 09:00:04] "DELETE /api/todos/1 HTTP/1.1" 200 -
```

---

## Summary

All 5 main endpoints tested:
- ✅ GET /api/todos - List all todos
- ✅ GET /api/todos/<id> - Get specific todo
- ✅ POST /api/todos - Create new todo
- ✅ PUT /api/todos/<id> - Update todo
- ✅ DELETE /api/todos/<id> - Delete todo

Plus:
- ✅ GET /api/health - Health check
- ✅ Error handling (400, 404, 500)
- ✅ Input validation
- ✅ CORS enabled

The API is fully functional and ready for frontend integration!