# Todo App Frontend

Modern, responsive frontend for the Todo application built with vanilla JavaScript, HTML5, and CSS3.

## Features

✅ **Clean, Modern Design** - Beautiful gradient UI with smooth animations
✅ **Responsive Layout** - Works perfectly on mobile, tablet, and desktop
✅ **Real-time Updates** - Instant feedback for all actions
✅ **Filter Todos** - View all, active, or completed todos
✅ **Edit Functionality** - Modal-based editing interface
✅ **Toast Notifications** - User-friendly success/error messages
✅ **Loading States** - Visual feedback during API calls
✅ **Empty States** - Helpful messages when no todos exist

## File Structure

```
frontend/
├── index.html      # Main HTML structure
├── styles.css      # Responsive CSS styling (643 lines)
├── app.js          # JavaScript for API interactions (357 lines)
└── README.md       # This file
```

## How to Run

### Option 1: Open Directly in Browser

1. Make sure the Flask backend is running on `http://localhost:5000`
2. Open `index.html` in your browser:
   - Double-click the file, or
   - Right-click → Open with → Your browser

### Option 2: Using Python HTTP Server (Recommended)

```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\frontend
python -m http.server 8000
```

Then open: http://localhost:8000

### Option 3: Using Live Server (VS Code)

1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

## Prerequisites

The Flask backend must be running:

```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app\backend
venv\Scripts\activate.bat
python app.py
```

Backend should be accessible at: http://localhost:5000

## API Configuration

The frontend connects to the backend API at:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

If your backend runs on a different port, update this in `app.js`.

## Features Overview

### 1. Add Todo
- Enter title (required)
- Add description (optional)
- Click "Add Todo" button

### 2. View Todos
- All todos displayed in a list
- Newest todos appear first
- Shows title, description, and creation date

### 3. Filter Todos
- **All**: Show all todos
- **Active**: Show incomplete todos
- **Completed**: Show completed todos
- Counts update automatically

### 4. Complete Todo
- Click checkbox to mark as complete
- Completed todos show with strikethrough
- Click again to mark as active

### 5. Edit Todo
- Click "Edit" button
- Modal opens with current values
- Update title and/or description
- Click "Save Changes"

### 6. Delete Todo
- Click "Delete" button
- Confirmation dialog appears
- Confirm to permanently delete

## UI Components

### Header
- App title with emoji
- Gradient background
- Subtitle text

### Add Todo Form
- Title input field
- Description textarea
- Submit button with icon

### Filter Tabs
- Three filter buttons
- Active state highlighting
- Todo counts for each filter

### Todo List
- Scrollable container
- Individual todo cards
- Hover effects
- Checkbox for completion
- Edit and delete buttons

### Edit Modal
- Overlay background
- Centered modal
- Form with current values
- Save and cancel buttons

### Toast Notifications
- Success messages (green)
- Error messages (red)
- Auto-dismiss after 3 seconds
- Slide-in animation

## Responsive Design

### Desktop (> 768px)
- Full-width container (max 800px)
- Side-by-side action buttons
- Larger text and spacing

### Tablet (768px - 480px)
- Adjusted padding
- Stacked action buttons
- Optimized touch targets

### Mobile (< 480px)
- Compact header
- Smaller filter buttons
- Full-width modals
- Touch-friendly interface

## Color Scheme

```css
Primary: #6366f1 (Indigo)
Secondary: #8b5cf6 (Purple)
Success: #10b981 (Green)
Danger: #ef4444 (Red)
Background: Linear gradient (Purple to Indigo)
```

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## Keyboard Shortcuts

- `Enter` in title field: Submit form
- `Escape` in modal: Close modal
- `Tab`: Navigate between fields

## Error Handling

The app handles various error scenarios:

- **Network errors**: Shows error toast
- **API failures**: Displays error message
- **Invalid input**: Prevents submission
- **Empty states**: Shows helpful message

## Performance

- Minimal dependencies (vanilla JS)
- Optimized CSS animations
- Efficient DOM updates
- Lazy loading of todos

## Customization

### Change API URL

Edit `app.js`:
```javascript
const API_BASE_URL = 'http://your-api-url:port/api';
```

### Modify Colors

Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    /* ... */
}
```

### Adjust Layout

Modify breakpoints in `styles.css`:
```css
@media (max-width: your-breakpoint) {
    /* Your styles */
}
```

## Troubleshooting

### Todos Not Loading

1. Check if backend is running: http://localhost:5000/api/health
2. Check browser console for errors (F12)
3. Verify CORS is enabled in Flask backend
4. Check API_BASE_URL in app.js

### CORS Errors

Make sure Flask-CORS is installed and configured:
```python
from flask_cors import CORS
CORS(app)
```

### Styling Issues

1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+F5)
3. Check if styles.css is loaded (Network tab in DevTools)

### JavaScript Errors

1. Open browser console (F12)
2. Check for error messages
3. Verify app.js is loaded
4. Check API responses in Network tab

## Development

### Making Changes

1. Edit HTML, CSS, or JavaScript files
2. Refresh browser to see changes
3. Use browser DevTools for debugging

### Testing

1. Test all CRUD operations
2. Test on different screen sizes
3. Test error scenarios
4. Test with slow network (DevTools throttling)

## Future Enhancements

Potential features to add:

- [ ] Drag and drop reordering
- [ ] Due dates and reminders
- [ ] Categories/tags
- [ ] Search functionality
- [ ] Bulk actions
- [ ] Dark mode toggle
- [ ] Keyboard shortcuts
- [ ] Offline support (PWA)
- [ ] Export/import todos
- [ ] User authentication

## Credits

Built with:
- Vanilla JavaScript (ES6+)
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Fetch API for HTTP requests

## License

MIT