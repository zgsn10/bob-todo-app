# 📝 Todo Application

A full-stack todo application with Flask backend and vanilla JavaScript frontend.

## 🎯 Features

- ✅ Create, read, update, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Filter todos (All, Active, Completed)
- ✅ Edit todo title and description
- ✅ Responsive design for all devices
- ✅ Real-time updates
- ✅ Toast notifications
- ✅ Modern, clean UI

## 🏗️ Project Structure

```
todo-app/
├── backend/                 # Flask REST API
│   ├── app.py              # Main Flask application
│   ├── models.py           # Database models
│   ├── database.py         # Database utilities
│   ├── requirements.txt    # Python dependencies
│   ├── test_app.py         # Unit tests (22 tests, 94% coverage)
│   └── README.md           # Backend documentation
├── frontend/               # JavaScript client
│   ├── index.html         # Main HTML
│   ├── styles.css         # Responsive CSS
│   ├── app.js             # JavaScript logic
│   └── README.md          # Frontend documentation
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- Modern web browser
- Command Prompt or PowerShell

### Step 1: Start the Backend

```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
python -m venv venv
venv\Scripts\activate.bat
python -m pip install Flask Flask-CORS Flask-SQLAlchemy
python app.py
```

Backend will run on: http://localhost:5000

### Step 2: Open the Frontend

**Option A: Direct File Access**
```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\frontend
start index.html
```

**Option B: HTTP Server (Recommended)**
```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\frontend
python -m http.server 8000
```
Then open: http://localhost:8000

### Step 3: Use the App!

1. Add your first todo
2. Mark it as complete
3. Edit or delete todos
4. Filter by status

## 📚 Documentation

- [Backend Documentation](backend/README.md) - API endpoints, setup, testing
- [Frontend Documentation](frontend/README.md) - UI features, customization
- [API Testing Guide](backend/API-TEST-GUIDE.md) - Complete curl commands
- [Testing Documentation](backend/TESTING.md) - Unit tests, coverage

## 🧪 Testing

### Run Backend Unit Tests

```cmd
cd backend
venv\Scripts\activate.bat
python -m pytest test_app.py -v
```

**Test Coverage:** 94% (22 tests)

### Test API Endpoints

```cmd
cd backend
test-api.bat
```

## 🛠️ Technology Stack

### Backend
- **Flask 3.0** - Web framework
- **Flask-CORS** - Cross-origin resource sharing
- **Flask-SQLAlchemy** - ORM
- **SQLite** - Database
- **pytest** - Testing framework

### Frontend
- **Vanilla JavaScript (ES6+)** - No frameworks
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **Fetch API** - HTTP requests

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/<id>` | Get specific todo |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/<id>` | Update todo |
| DELETE | `/api/todos/<id>` | Delete todo |

## 💾 Database Schema

### Todos Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY | Auto-increment ID |
| title | TEXT | NOT NULL | Todo title |
| description | TEXT | NULL | Optional description |
| completed | BOOLEAN | DEFAULT 0 | Completion status |
| created_at | TIMESTAMP | DEFAULT NOW | Creation time |

## 🎨 UI Features

- **Modern Design** - Clean, gradient-based interface
- **Responsive** - Works on mobile, tablet, desktop
- **Animations** - Smooth transitions and effects
- **Toast Notifications** - User feedback
- **Modal Editing** - Inline edit functionality
- **Filter Tabs** - View all, active, or completed
- **Empty States** - Helpful messages
- **Loading States** - Visual feedback

## 🔧 Configuration

### Change Backend Port

Edit `backend/app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### Change Frontend API URL

Edit `frontend/app.js`:
```javascript
const API_BASE_URL = 'http://localhost:5001/api';
```

## 🐛 Troubleshooting

### Backend Won't Start

1. Check Python version: `python --version`
2. Activate virtual environment
3. Install dependencies: `pip install -r requirements.txt`
4. Check port 5000 is not in use

### Frontend Can't Connect

1. Verify backend is running: http://localhost:5000/api/health
2. Check browser console for errors (F12)
3. Verify CORS is enabled in Flask
4. Check API_BASE_URL in app.js

### CORS Errors

Make sure Flask-CORS is installed:
```cmd
pip install Flask-CORS
```

And enabled in app.py:
```python
from flask_cors import CORS
CORS(app)
```

## 📖 Usage Examples

### Create a Todo

```javascript
// Frontend
const todo = await createTodo({
    title: "Buy groceries",
    description: "Milk, eggs, bread",
    completed: false
});
```

```bash
# Backend API
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk, eggs, bread"}'
```

### Update a Todo

```javascript
// Frontend
const updated = await updateTodo(1, { completed: true });
```

```bash
# Backend API
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

## 🚀 Deployment

### Backend Deployment

For production, use a WSGI server:

```bash
pip install gunicorn
gunicorn app:app
```

### Frontend Deployment

Deploy static files to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting

Update API_BASE_URL to your production backend URL.

## 🔐 Security Notes

Current implementation is for development only:
- No authentication
- No rate limiting
- Debug mode enabled
- CORS allows all origins

For production:
- Add user authentication
- Implement rate limiting
- Disable debug mode
- Restrict CORS origins
- Use HTTPS
- Add input sanitization

## 📊 Project Stats

- **Backend:** 201 lines (app.py) + 27 lines (models.py)
- **Frontend:** 127 lines (HTML) + 643 lines (CSS) + 357 lines (JS)
- **Tests:** 396 lines (22 test cases)
- **Documentation:** 1000+ lines across multiple files
- **Test Coverage:** 94%

## 🎯 Future Enhancements

- [ ] User authentication
- [ ] Due dates and reminders
- [ ] Categories/tags
- [ ] Search functionality
- [ ] Drag and drop reordering
- [ ] Dark mode
- [ ] Offline support (PWA)
- [ ] Export/import data
- [ ] Recurring todos
- [ ] Collaboration features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📝 License

MIT License - feel free to use this project for learning or production.

## 👨‍💻 Author

Built with Flask and vanilla JavaScript as a full-stack todo application example.

## 🙏 Acknowledgments

- Flask documentation
- MDN Web Docs
- Modern CSS techniques
- REST API best practices

---

**Happy Todo-ing! 📝✨**