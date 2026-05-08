/**
 * ============================================================================
 * TODO APPLICATION - FRONTEND JAVASCRIPT
 * ============================================================================
 * 
 * This file contains all the JavaScript logic for the Todo application.
 * It handles communication with the Flask backend API and manages the UI.
 * 
 * Key Concepts Covered:
 * - Async/Await for handling asynchronous operations
 * - Fetch API for making HTTP requests
 * - DOM manipulation for updating the user interface
 * - Error handling with try-catch blocks
 * - Event listeners for user interactions
 * 
 * Author: Todo App Team
 * Last Updated: 2026-05-08
 */

// ============================================================================
// CONFIGURATION
// ============================================================================

/**
 * API_BASE_URL: The base URL for our Flask backend API
 * 
 * This is where all our API requests will be sent. The backend must be
 * running on this address for the frontend to work properly.
 * 
 * Example endpoints:
 * - GET http://localhost:5000/api/todos (get all todos)
 * - POST http://localhost:5000/api/todos (create new todo)
 */
const API_BASE_URL = 'http://localhost:5000/api';

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

/**
 * Application State Variables
 * 
 * These variables store the current state of our application:
 * - todos: Array of all todo objects from the database
 * - currentFilter: Which filter is active ('all', 'active', or 'completed')
 * 
 * We keep todos in memory to avoid unnecessary API calls when filtering.
 */
let todos = [];
let currentFilter = 'all';

// ============================================================================
// DOM ELEMENT REFERENCES
// ============================================================================

/**
 * DOM Element References
 * 
 * We store references to frequently used HTML elements to avoid
 * repeatedly querying the DOM, which improves performance.
 * 
 * getElementById() is faster than querySelector() for IDs.
 * querySelectorAll() returns a NodeList of all matching elements.
 */
const todoForm = document.getElementById('todoForm');
const todoList = document.getElementById('todoList');
const todoTitle = document.getElementById('todoTitle');
const todoDescription = document.getElementById('todoDescription');
const loadingSpinner = document.getElementById('loadingSpinner');
const emptyState = document.getElementById('emptyState');
const filterButtons = document.querySelectorAll('.filter-btn');
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
const toast = document.getElementById('toast');

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * DOMContentLoaded Event Listener
 * 
 * This event fires when the HTML document has been completely loaded
 * and parsed, without waiting for stylesheets, images, etc.
 * 
 * Why we use this:
 * - Ensures all DOM elements exist before we try to access them
 * - Prevents errors from trying to manipulate elements that don't exist yet
 * - Standard practice for initializing JavaScript applications
 */
document.addEventListener('DOMContentLoaded', () => {
    // Load todos from the API when the page loads
    loadTodos();
    
    // Set up all event listeners (form submissions, button clicks, etc.)
    setupEventListeners();
});

// ============================================================================
// EVENT LISTENER SETUP
// ============================================================================

/**
 * Setup Event Listeners
 * 
 * This function attaches event listeners to various UI elements.
 * Event listeners "listen" for user actions (clicks, form submissions, etc.)
 * and execute code when those actions occur.
 * 
 * Why we separate this into a function:
 * - Keeps initialization code organized
 * - Makes it easy to see all event listeners in one place
 * - Allows us to remove and re-add listeners if needed
 */
function setupEventListeners() {
    /**
     * Form Submission Listeners
     * 
     * 'submit' event fires when a form is submitted (button click or Enter key)
     * We use addEventListener instead of onclick for better practice:
     * - Can attach multiple listeners to the same event
     * - Easier to remove listeners later
     * - More flexible and maintainable
     */
    todoForm.addEventListener('submit', handleAddTodo);
    editForm.addEventListener('submit', handleEditTodo);
    
    /**
     * Filter Button Listeners
     * 
     * forEach() loops through each filter button and attaches a click listener.
     * Arrow functions (=>) provide a concise way to write functions.
     * 
     * dataset.filter accesses the data-filter attribute from HTML:
     * <button data-filter="all"> → btn.dataset.filter = "all"
     */
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update which filter is active
            currentFilter = btn.dataset.filter;
            
            // Update button styling (remove 'active' from all, add to clicked)
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Re-render the todo list with the new filter
            renderTodos();
        });
    });
    
    /**
     * Modal Close on Outside Click
     * 
     * This allows users to close the edit modal by clicking outside of it.
     * e.target is the element that was actually clicked.
     * If they clicked the modal backdrop (not the content), close it.
     */
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeEditModal();
        }
    });
}

// ============================================================================
// API FUNCTIONS - ASYNC/AWAIT EXPLAINED
// ============================================================================

/**
 * UNDERSTANDING ASYNC/AWAIT
 * 
 * JavaScript is single-threaded, meaning it can only do one thing at a time.
 * API calls take time (network latency), so we use async/await to handle them.
 * 
 * Without async/await:
 * - Code would freeze while waiting for API responses
 * - User interface would become unresponsive
 * - Bad user experience
 * 
 * With async/await:
 * - Code continues running while waiting for API responses
 * - UI remains responsive
 * - Code is easier to read than callbacks or promises
 * 
 * Key Terms:
 * - async: Marks a function as asynchronous (returns a Promise)
 * - await: Pauses execution until a Promise resolves
 * - Promise: Represents a value that will be available in the future
 * - try-catch: Handles errors that might occur during async operations
 */

/**
 * Fetch Todos from API
 * 
 * This function retrieves all todos from the backend database.
 * 
 * @returns {Promise<Array>} Array of todo objects
 * 
 * How it works:
 * 1. Send GET request to /api/todos endpoint
 * 2. Wait for response (await pauses here)
 * 3. Parse JSON response
 * 4. Return the data array
 * 5. If error occurs, catch it and show error message
 */
async function fetchTodos() {
    try {
        /**
         * fetch() is the modern way to make HTTP requests in JavaScript
         * 
         * It returns a Promise that resolves to a Response object.
         * await pauses execution until the Promise resolves.
         * 
         * Why we use fetch():
         * - Built into modern browsers (no library needed)
         * - Promise-based (works well with async/await)
         * - Cleaner syntax than older XMLHttpRequest
         */
        const response = await fetch(`${API_BASE_URL}/todos`);
        
        /**
         * response.json() parses the JSON response body
         * 
         * This is also asynchronous, so we await it.
         * The backend sends JSON like: {"success": true, "data": [...]}
         */
        const data = await response.json();
        
        /**
         * Check if the API call was successful
         * 
         * Our backend always includes a 'success' field in responses.
         * If successful, return the data array.
         * If not, throw an error to be caught below.
         */
        if (data.success) {
            return data.data;
        } else {
            throw new Error(data.error || 'Failed to fetch todos');
        }
    } catch (error) {
        /**
         * Error Handling with try-catch
         * 
         * If anything goes wrong in the try block, execution jumps here.
         * Common errors:
         * - Network error (backend not running)
         * - Invalid JSON response
         * - Backend returned an error
         * 
         * We log the error for debugging and show a user-friendly message.
         */
        console.error('Error fetching todos:', error);
        showToast('Failed to load todos', 'error');
        return []; // Return empty array so app doesn't crash
    }
}

/**
 * Create New Todo via API
 * 
 * This function sends a POST request to create a new todo in the database.
 * 
 * @param {Object} todoData - The todo data to create
 * @param {string} todoData.title - Todo title (required)
 * @param {string} todoData.description - Todo description (optional)
 * @param {boolean} todoData.completed - Completion status (optional)
 * @returns {Promise<Object|null>} Created todo object or null if failed
 * 
 * HTTP Methods Explained:
 * - GET: Retrieve data (read)
 * - POST: Create new data (create)
 * - PUT: Update existing data (update)
 * - DELETE: Remove data (delete)
 */
async function createTodo(todoData) {
    try {
        /**
         * POST Request Configuration
         * 
         * fetch() takes two arguments:
         * 1. URL - where to send the request
         * 2. Options object - configuration for the request
         * 
         * Options explained:
         * - method: HTTP method (POST for creating)
         * - headers: Metadata about the request
         *   - Content-Type tells server we're sending JSON
         * - body: The actual data to send
         *   - JSON.stringify() converts JavaScript object to JSON string
         */
        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(todoData),
        });
        
        // Parse the JSON response
        const data = await response.json();
        
        // Check if creation was successful
        if (data.success) {
            return data.data; // Return the newly created todo
        } else {
            throw new Error(data.error || 'Failed to create todo');
        }
    } catch (error) {
        console.error('Error creating todo:', error);
        showToast(error.message, 'error');
        return null; // Return null to indicate failure
    }
}

/**
 * Update Existing Todo via API
 * 
 * This function sends a PUT request to update a todo in the database.
 * 
 * @param {number} id - The ID of the todo to update
 * @param {Object} updates - Object containing fields to update
 * @returns {Promise<Object|null>} Updated todo object or null if failed
 * 
 * Partial Updates:
 * You can update just one field (e.g., {completed: true}) without
 * sending all fields. The backend merges the updates with existing data.
 */
async function updateTodo(id, updates) {
    try {
        /**
         * PUT Request for Updates
         * 
         * Similar to POST, but:
         * - Uses PUT method (for updates)
         * - Includes the todo ID in the URL
         * - Only sends fields that need to be updated
         */
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updates),
        });
        
        const data = await response.json();
        
        if (data.success) {
            return data.data;
        } else {
            throw new Error(data.error || 'Failed to update todo');
        }
    } catch (error) {
        console.error('Error updating todo:', error);
        showToast(error.message, 'error');
        return null;
    }
}

/**
 * Delete Todo via API
 * 
 * This function sends a DELETE request to remove a todo from the database.
 * 
 * @param {number} id - The ID of the todo to delete
 * @returns {Promise<boolean>} True if successful, false otherwise
 */
async function deleteTodo(id) {
    try {
        /**
         * DELETE Request
         * 
         * Simplest request type:
         * - No body needed (ID is in URL)
         * - No special headers required
         * - Just specify the method
         */
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE',
        });
        
        const data = await response.json();
        
        if (data.success) {
            return true;
        } else {
            throw new Error(data.error || 'Failed to delete todo');
        }
    } catch (error) {
        console.error('Error deleting todo:', error);
        showToast(error.message, 'error');
        return false;
    }
}

// ============================================================================
// EVENT HANDLERS - USER INTERACTION
// ============================================================================

/**
 * Handle Add Todo Form Submission
 * 
 * This function is called when the user submits the "Add Todo" form.
 * 
 * @param {Event} e - The form submission event
 * 
 * Event Object (e):
 * - Contains information about the event that occurred
 * - e.preventDefault() stops the default form submission behavior
 *   (which would reload the page)
 */
async function handleAddTodo(e) {
    // Prevent default form submission (page reload)
    e.preventDefault();
    
    /**
     * Get Form Values
     * 
     * .value gets the current value of an input field
     * .trim() removes whitespace from start and end
     * 
     * Why trim()?
     * - Prevents todos with only spaces
     * - Cleans up user input
     * - Standard practice for text inputs
     */
    const title = todoTitle.value.trim();
    const description = todoDescription.value.trim();
    
    /**
     * Input Validation
     * 
     * Always validate user input before sending to API:
     * - Prevents unnecessary API calls
     * - Provides immediate feedback
     * - Reduces server load
     */
    if (!title) {
        showToast('Please enter a title', 'error');
        return; // Exit function early if validation fails
    }
    
    /**
     * Create Todo via API
     * 
     * await pauses here until the API call completes.
     * newTodo will be the created todo object or null if failed.
     */
    const newTodo = await createTodo({
        title,
        description,
        completed: false
    });
    
    /**
     * Update UI if Successful
     * 
     * Only update the UI if the API call succeeded.
     * unshift() adds the new todo to the beginning of the array.
     */
    if (newTodo) {
        todos.unshift(newTodo); // Add to start of array (newest first)
        renderTodos(); // Re-render the list to show new todo
        todoForm.reset(); // Clear the form inputs
        showToast('Todo added successfully!', 'success');
    }
}

/**
 * Handle Toggle Todo Completion
 * 
 * This function is called when the user clicks a todo's checkbox.
 * 
 * @param {number} id - The ID of the todo to toggle
 * @param {boolean} completed - Current completion status
 * 
 * Why pass completed as parameter?
 * - We need to know current state to toggle it
 * - !completed flips the boolean (true → false, false → true)
 */
async function handleToggleComplete(id, completed) {
    // Update the todo with opposite completion status
    const updated = await updateTodo(id, { completed: !completed });
    
    if (updated) {
        /**
         * Update Local State
         * 
         * findIndex() finds the position of the todo in our array.
         * We update our local copy to match the database.
         * 
         * Why update local state?
         * - Keeps UI in sync with database
         * - Avoids unnecessary API calls to refresh all todos
         * - Provides instant feedback to user
         */
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            todos[index] = updated;
            renderTodos();
            showToast(
                updated.completed ? 'Todo completed!' : 'Todo marked as active',
                'success'
            );
        }
    }
}

/**
 * Handle Delete Todo
 * 
 * This function is called when the user clicks the delete button.
 * 
 * @param {number} id - The ID of the todo to delete
 * 
 * User Confirmation:
 * - confirm() shows a browser dialog
 * - Returns true if user clicks OK, false if Cancel
 * - Prevents accidental deletions
 */
async function handleDeleteTodo(id) {
    // Ask for confirmation before deleting
    if (!confirm('Are you sure you want to delete this todo?')) {
        return; // Exit if user cancels
    }
    
    const success = await deleteTodo(id);
    
    if (success) {
        /**
         * Remove from Local State
         * 
         * filter() creates a new array excluding the deleted todo.
         * t => t.id !== id means "keep all todos except the one with this ID"
         * 
         * Arrow Function Explained:
         * t => t.id !== id
         * is equivalent to:
         * function(t) { return t.id !== id; }
         */
        todos = todos.filter(t => t.id !== id);
        renderTodos();
        showToast('Todo deleted successfully!', 'success');
    }
}

/**
 * Handle Edit Button Click
 * 
 * This function opens the edit modal and populates it with todo data.
 * 
 * @param {Object} todo - The todo object to edit
 * 
 * Why pass the whole todo object?
 * - Need all fields to populate the form
 * - Easier than passing individual parameters
 * - JavaScript objects are passed by reference (efficient)
 */
function handleEditClick(todo) {
    // Populate the edit form with current todo data
    document.getElementById('editTodoId').value = todo.id;
    document.getElementById('editTodoTitle').value = todo.title;
    document.getElementById('editTodoDescription').value = todo.description || '';
    
    // Show the modal
    editModal.classList.add('show');
}

/**
 * Handle Edit Form Submission
 * 
 * This function is called when the user submits the edit form.
 * 
 * @param {Event} e - The form submission event
 */
async function handleEditTodo(e) {
    e.preventDefault();
    
    // Get form values
    const id = parseInt(document.getElementById('editTodoId').value);
    const title = document.getElementById('editTodoTitle').value.trim();
    const description = document.getElementById('editTodoDescription').value.trim();
    
    // Validate title
    if (!title) {
        showToast('Please enter a title', 'error');
        return;
    }
    
    // Update via API
    const updated = await updateTodo(id, { title, description });
    
    if (updated) {
        // Update local state
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            todos[index] = updated;
            renderTodos();
            closeEditModal();
            showToast('Todo updated successfully!', 'success');
        }
    }
}

/**
 * Close Edit Modal
 * 
 * Hides the edit modal and resets the form.
 */
function closeEditModal() {
    editModal.classList.remove('show');
    editForm.reset();
}

// ============================================================================
// RENDERING FUNCTIONS - DOM MANIPULATION
// ============================================================================

/**
 * Load Todos from API
 * 
 * This function is called when the page loads to fetch all todos.
 * 
 * Flow:
 * 1. Show loading spinner
 * 2. Fetch todos from API
 * 3. Render todos in the UI
 * 4. Hide loading spinner
 */
async function loadTodos() {
    showLoading(true);
    todos = await fetchTodos();
    renderTodos();
    showLoading(false);
}

/**
 * Render Todos in the UI
 * 
 * This is the main rendering function that updates the todo list display.
 * 
 * DOM Manipulation:
 * - Reading: Getting values from HTML elements
 * - Writing: Updating HTML elements with new content
 * 
 * Why separate rendering from data fetching?
 * - Can re-render without fetching (e.g., when filtering)
 * - Keeps concerns separated (data vs. display)
 * - Easier to test and maintain
 */
function renderTodos() {
    // Get filtered todos based on current filter
    const filteredTodos = getFilteredTodos();
    
    // Update the count badges
    updateCounts();
    
    /**
     * Handle Empty State
     * 
     * Show different UI when there are no todos vs. when filter has no results.
     * style.display controls whether an element is visible.
     */
    if (todos.length === 0) {
        emptyState.style.display = 'block';
        todoList.style.display = 'none';
        return; // Exit early, nothing to render
    } else {
        emptyState.style.display = 'none';
        todoList.style.display = 'block';
    }
    
    // Handle empty filter results
    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li class="empty-state"><p>No todos in this category</p></li>';
        return;
    }
    
    /**
     * Render Todo Items
     * 
     * map() transforms each todo object into HTML string.
     * join('') combines all HTML strings into one.
     * innerHTML replaces the list's content with new HTML.
     * 
     * Why use map()?
     * - Functional programming approach
     * - Creates new array without modifying original
     * - Concise and readable
     */
    todoList.innerHTML = filteredTodos.map(todo => createTodoElement(todo)).join('');
}

/**
 * Get Filtered Todos
 * 
 * Returns todos based on the current filter setting.
 * 
 * @returns {Array} Filtered array of todos
 * 
 * Array Methods:
 * - filter() creates a new array with elements that pass a test
 * - The test is a function that returns true/false
 * - Original array is not modified
 */
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            // Return only incomplete todos
            return todos.filter(t => !t.completed);
        case 'completed':
            // Return only completed todos
            return todos.filter(t => t.completed);
        default:
            // Return all todos
            return todos;
    }
}

/**
 * Create HTML for a Todo Item
 * 
 * This function generates the HTML string for a single todo.
 * 
 * @param {Object} todo - The todo object to render
 * @returns {string} HTML string for the todo item
 * 
 * Template Literals:
 * - Use backticks (`) instead of quotes
 * - Can span multiple lines
 * - Can embed expressions with ${expression}
 * - Much cleaner than string concatenation
 */
function createTodoElement(todo) {
    /**
     * Format Date for Display
     * 
     * Date object provides methods to format dates.
     * toLocaleDateString() formats date according to locale.
     * 
     * Options object customizes the format:
     * - year: 'numeric' → 2026
     * - month: 'short' → May
     * - day: 'numeric' → 8
     * - hour/minute: '2-digit' → 09:30
     */
    const date = new Date(todo.created_at);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    /**
     * Generate HTML String
     * 
     * Template literal with embedded expressions:
     * - ${todo.completed ? 'completed' : ''} → conditional class
     * - ${todo.completed ? 'checked' : ''} → conditional attribute
     * - ${escapeHtml(todo.title)} → XSS protection
     * - ${todo.description ? `...` : ''} → conditional rendering
     * 
     * Ternary Operator (? :):
     * condition ? valueIfTrue : valueIfFalse
     * 
     * Why escape HTML?
     * - Prevents XSS (Cross-Site Scripting) attacks
     * - User input might contain malicious code
     * - Always sanitize user-generated content
     */
    return `
        <li class="todo-item ${todo.completed ? 'completed' : ''}">
            <div class="todo-content">
                <div class="checkbox-wrapper">
                    <input 
                        type="checkbox" 
                        class="todo-checkbox" 
                        ${todo.completed ? 'checked' : ''}
                        onchange="handleToggleComplete(${todo.id}, ${todo.completed})"
                    >
                </div>
                <div class="todo-text">
                    <div class="todo-title">${escapeHtml(todo.title)}</div>
                    ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
                    <div class="todo-date">Created: ${formattedDate}</div>
                </div>
            </div>
            <div class="todo-actions">
                <button class="btn-edit" onclick='handleEditClick(${JSON.stringify(todo)})'>
                    ✏️ Edit
                </button>
                <button class="btn-delete" onclick="handleDeleteTodo(${todo.id})">
                    🗑️ Delete
                </button>
            </div>
        </li>
    `;
}

/**
 * Update Todo Counts
 * 
 * Updates the count badges on filter buttons.
 * 
 * Why update counts?
 * - Provides useful information to user
 * - Shows how many todos in each category
 * - Updates in real-time as todos change
 */
function updateCounts() {
    const allCount = todos.length;
    const activeCount = todos.filter(t => !t.completed).length;
    const completedCount = todos.filter(t => t.completed).length;
    
    // textContent is safer than innerHTML for plain text
    document.getElementById('countAll').textContent = allCount;
    document.getElementById('countActive').textContent = activeCount;
    document.getElementById('countCompleted').textContent = completedCount;
}

// ============================================================================
// UTILITY FUNCTIONS - HELPER FUNCTIONS
// ============================================================================

/**
 * Show/Hide Loading Spinner
 * 
 * Provides visual feedback during API calls.
 * 
 * @param {boolean} show - Whether to show or hide the spinner
 * 
 * Why show loading states?
 * - User knows something is happening
 * - Prevents confusion during slow network
 * - Professional user experience
 */
function showLoading(show) {
    loadingSpinner.style.display = show ? 'flex' : 'none';
}

/**
 * Show Toast Notification
 * 
 * Displays a temporary message to the user.
 * 
 * @param {string} message - The message to display
 * @param {string} type - The type of message ('success' or 'error')
 * 
 * How it works:
 * 1. Set message text
 * 2. Add CSS classes for styling
 * 3. Show the toast
 * 4. After 3 seconds, hide it automatically
 * 
 * setTimeout():
 * - Executes code after a delay
 * - First parameter: function to execute
 * - Second parameter: delay in milliseconds (3000 = 3 seconds)
 */
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * Escape HTML to Prevent XSS Attacks
 * 
 * Converts special HTML characters to safe entities.
 * 
 * @param {string} text - The text to escape
 * @returns {string} Escaped text safe for HTML
 * 
 * XSS (Cross-Site Scripting) Attack Example:
 * User enters: <script>alert('hacked!')</script>
 * Without escaping: Script would execute
 * With escaping: Displays as plain text
 * 
 * How it works:
 * 1. Create a temporary div element
 * 2. Set textContent (automatically escapes)
 * 3. Read innerHTML (gets escaped version)
 * 
 * Why this works:
 * - textContent treats everything as plain text
 * - innerHTML returns the escaped HTML
 * - Browser does the escaping for us
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================================
// GLOBAL FUNCTION EXPOSURE
// ============================================================================

/**
 * Make Functions Globally Available
 * 
 * These functions are called from HTML onclick attributes,
 * so they need to be accessible from the global scope.
 * 
 * window is the global object in browsers.
 * window.functionName makes the function globally accessible.
 * 
 * Why do this?
 * - onclick attributes in HTML need global functions
 * - Alternative would be to use addEventListener (better practice)
 * - This approach is simpler for beginners
 * 
 * Better Practice (for future):
 * Instead of onclick in HTML, use:
 * element.addEventListener('click', functionName)
 */
window.handleToggleComplete = handleToggleComplete;
window.handleDeleteTodo = handleDeleteTodo;
window.handleEditClick = handleEditClick;
window.closeEditModal = closeEditModal;

/**
 * ============================================================================
 * END OF FILE
 * ============================================================================
 * 
 * Summary of Key Concepts:
 * 
 * 1. Async/Await: Handle asynchronous operations cleanly
 * 2. Fetch API: Make HTTP requests to backend
 * 3. Error Handling: Try-catch blocks for robust code
 * 4. DOM Manipulation: Update UI based on data
 * 5. Event Listeners: Respond to user interactions
 * 6. State Management: Keep data in sync with UI
 * 7. Security: Escape user input to prevent XSS
 * 8. User Experience: Loading states, notifications, confirmations
 * 
 * Next Steps for Learning:
 * - Study the Fetch API documentation
 * - Learn about Promises and async/await in depth
 * - Explore modern JavaScript frameworks (React, Vue, Angular)
 * - Practice building more complex applications
 * - Learn about state management libraries (Redux, Vuex)
 */

// Made with Bob
