# Todo App Backend

Flask REST API backend for the Todo application.

## Features

- RESTful API with CRUD operations
- SQLAlchemy ORM with SQLite database
- CORS enabled for frontend communication
- Input validation and error handling
- JSON response format

## Project Structure

```
backend/
├── app.py              # Main Flask application with routes
├── models.py           # SQLAlchemy Todo model
├── database.py         # Database initialization utilities
├── requirements.txt    # Python dependencies
├── todos.db           # SQLite database (created automatically)
└── README.md          # This file
```

## Setup Instructions

### 1. Create Virtual Environment

```bash
# Navigate to backend directory
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend

# Create virtual environment
python -m venv venv
```

### 2. Activate Virtual Environment

**PowerShell:**
```powershell
.\venv\Scripts\Activate.ps1
```

**Command Prompt:**
```cmd
.\venv\Scripts\activate.bat
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/todos` | Get all todos | None |
| GET | `/todos/<id>` | Get specific todo | None |
| POST | `/todos` | Create new todo | `{title, description?, completed?}` |
| PUT | `/todos/<id>` | Update todo | `{title?, description?, completed?}` |
| DELETE | `/todos/<id>` | Delete todo | None |
| GET | `/health` | Health check | None |

## API Examples

### Create a Todo

```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

### Get All Todos

```bash
curl http://localhost:5000/api/todos
```

### Update a Todo

```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete a Todo

```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## Response Format

### Success Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-05-08T10:00:00"
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": "Todo not found"
}
```

## Database Schema

### Todo Model

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | Integer | Primary Key | Auto-incrementing ID |
| title | String(200) | NOT NULL | Todo title |
| description | Text | Nullable | Optional description |
| completed | Boolean | Default: False | Completion status |
| created_at | DateTime | Default: UTC now | Creation timestamp |

## Development

### Reset Database

If you need to reset the database:

```python
from app import app
from database import reset_db

reset_db(app)
```

### Debug Mode

The application runs in debug mode by default. To disable:

```python
# In app.py, change:
app.run(debug=False, host='0.0.0.0', port=5000)
```

## Troubleshooting

### Port Already in Use

If port 5000 is already in use, change it in `app.py`:

```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### CORS Issues

CORS is enabled for all origins. To restrict:

```python
# In app.py
CORS(app, origins=['http://localhost:8000'])
```

### Database Issues

Delete `todos.db` and restart the application to recreate the database.

## Dependencies

- Flask 3.0.0 - Web framework
- Flask-CORS 4.0.0 - CORS support
- Flask-SQLAlchemy 3.1.1 - ORM for database operations

## License

MIT