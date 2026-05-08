"""
Unit tests for Todo API endpoints
Tests all CRUD operations and edge cases
Target: 90%+ code coverage
"""

import unittest
import json
from app import app, db
from models import Todo


class TodoAPITestCase(unittest.TestCase):
    """Test case for Todo API endpoints"""
    
    def setUp(self):
        """Set up test client and database before each test"""
        app.config['TESTING'] = True
        app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
        self.client = app.test_client()
        
        with app.app_context():
            db.create_all()
    
    def tearDown(self):
        """Clean up after each test"""
        with app.app_context():
            db.session.remove()
            db.drop_all()
    
    def create_todo(self, title, description="", completed=False):
        """Helper method to create a todo"""
        return self.client.post('/api/todos',
                                data=json.dumps({
                                    'title': title,
                                    'description': description,
                                    'completed': completed
                                }),
                                content_type='application/json')
    
    # Health Check Tests
    
    def test_health_check(self):
        """Test health check endpoint"""
        response = self.client.get('/api/health')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 200)
        self.assertTrue(data['success'])
        self.assertEqual(data['message'], 'API is running')
    
    # GET /api/todos Tests
    
    def test_get_todos_empty(self):
        """Test getting todos when database is empty"""
        response = self.client.get('/api/todos')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 200)
        self.assertTrue(data['success'])
        self.assertEqual(data['data'], [])
    
    def test_get_todos_with_data(self):
        """Test getting todos when database has data"""
        # Create test todos
        self.create_todo('Todo 1', 'Description 1')
        self.create_todo('Todo 2', 'Description 2', True)
        
        response = self.client.get('/api/todos')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 200)
        self.assertTrue(data['success'])
        self.assertEqual(len(data['data']), 2)
        
        # Check order (newest first)
        self.assertEqual(data['data'][0]['title'], 'Todo 2')
        self.assertEqual(data['data'][1]['title'], 'Todo 1')
    
    # GET /api/todos/<id> Tests
    
    def test_get_todo_by_id_success(self):
        """Test getting a specific todo by ID"""
        # Create a todo
        create_response = self.create_todo('Test Todo', 'Test Description')
        created_data = json.loads(create_response.data)
        todo_id = created_data['data']['id']
        
        # Get the todo
        response = self.client.get(f'/api/todos/{todo_id}')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 200)
        self.assertTrue(data['success'])
        self.assertEqual(data['data']['title'], 'Test Todo')
        self.assertEqual(data['data']['description'], 'Test Description')
    
    def test_get_todo_by_id_not_found(self):
        """Test getting a non-existent todo"""
        response = self.client.get('/api/todos/999')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 404)
        self.assertFalse(data['success'])
        self.assertEqual(data['error'], 'Todo not found')
    
    # POST /api/todos Tests
    
    def test_create_todo_success(self):
        """Test creating a new todo with all fields"""
        response = self.create_todo('New Todo', 'New Description', False)
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 201)
        self.assertTrue(data['success'])
        self.assertEqual(data['data']['title'], 'New Todo')
        self.assertEqual(data['data']['description'], 'New Description')
        self.assertFalse(data['data']['completed'])
        self.assertIsNotNone(data['data']['id'])
        self.assertIsNotNone(data['data']['created_at'])
    
    def test_create_todo_minimal(self):
        """Test creating a todo with only required fields"""
        response = self.client.post('/api/todos',
                                   data=json.dumps({'title': 'Minimal Todo'}),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 201)
        self.assertTrue(data['success'])
        self.assertEqual(data['data']['title'], 'Minimal Todo')
        self.assertEqual(data['data']['description'], '')
        self.assertFalse(data['data']['completed'])
    
    def test_create_todo_missing_title(self):
        """Test creating a todo without title (should fail)"""
        response = self.client.post('/api/todos',
                                   data=json.dumps({'description': 'No title'}),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 400)
        self.assertFalse(data['success'])
        self.assertEqual(data['error'], 'Title is required')
    
    def test_create_todo_empty_title(self):
        """Test creating a todo with empty title (should fail)"""
        response = self.client.post('/api/todos',
                                   data=json.dumps({'title': ''}),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 400)
        self.assertFalse(data['success'])
        self.assertEqual(data['error'], 'Title is required')
    
    def test_create_todo_no_data(self):
        """Test creating a todo with no data (should fail)"""
        response = self.client.post('/api/todos',
                                   data=json.dumps({}),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 400)
        self.assertFalse(data['success'])
    
    def test_create_todo_invalid_json(self):
        """Test creating a todo with invalid JSON"""
        response = self.client.post('/api/todos',
                                   data='invalid json',
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 400)
        self.assertFalse(data['success'])
    
    # PUT /api/todos/<id> Tests
    
    def test_update_todo_title(self):
        """Test updating todo title"""
        # Create a todo
        create_response = self.create_todo('Original Title')
        created_data = json.loads(create_response.data)
        todo_id = created_data['data']['id']
        
        # Update title
        response = self.client.put(f'/api/todos/{todo_id}',
                                   data=json.dumps({'title': 'Updated Title'}),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 200)
        self.assertTrue(data['success'])
        self.assertEqual(data['data']['title'], 'Updated Title')
    
    def test_update_todo_description(self):
        """Test updating todo description"""
        create_response = self.create_todo('Test Todo', 'Original Description')
        created_data = json.loads(create_response.data)
        todo_id = created_data['data']['id']
        
        response = self.client.put(f'/api/todos/{todo_id}',
                                   data=json.dumps({'description': 'Updated Description'}),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 200)
        self.assertTrue(data['success'])
        self.assertEqual(data['data']['description'], 'Updated Description')
        self.assertEqual(data['data']['title'], 'Test Todo')  # Title unchanged
    
    def test_update_todo_completed(self):
        """Test marking todo as completed"""
        create_response = self.create_todo('Test Todo')
        created_data = json.loads(create_response.data)
        todo_id = created_data['data']['id']
        
        response = self.client.put(f'/api/todos/{todo_id}',
                                   data=json.dumps({'completed': True}),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 200)
        self.assertTrue(data['success'])
        self.assertTrue(data['data']['completed'])
    
    def test_update_todo_multiple_fields(self):
        """Test updating multiple fields at once"""
        create_response = self.create_todo('Original', 'Original Desc')
        created_data = json.loads(create_response.data)
        todo_id = created_data['data']['id']
        
        response = self.client.put(f'/api/todos/{todo_id}',
                                   data=json.dumps({
                                       'title': 'Updated',
                                       'description': 'Updated Desc',
                                       'completed': True
                                   }),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 200)
        self.assertTrue(data['success'])
        self.assertEqual(data['data']['title'], 'Updated')
        self.assertEqual(data['data']['description'], 'Updated Desc')
        self.assertTrue(data['data']['completed'])
    
    def test_update_todo_empty_title(self):
        """Test updating todo with empty title (should fail)"""
        create_response = self.create_todo('Test Todo')
        created_data = json.loads(create_response.data)
        todo_id = created_data['data']['id']
        
        response = self.client.put(f'/api/todos/{todo_id}',
                                   data=json.dumps({'title': ''}),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 400)
        self.assertFalse(data['success'])
        self.assertEqual(data['error'], 'Title cannot be empty')
    
    def test_update_todo_not_found(self):
        """Test updating a non-existent todo"""
        response = self.client.put('/api/todos/999',
                                   data=json.dumps({'title': 'Updated'}),
                                   content_type='application/json')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 404)
        self.assertFalse(data['success'])
        self.assertEqual(data['error'], 'Todo not found')
    
    # DELETE /api/todos/<id> Tests
    
    def test_delete_todo_success(self):
        """Test deleting a todo"""
        # Create a todo
        create_response = self.create_todo('To Delete')
        created_data = json.loads(create_response.data)
        todo_id = created_data['data']['id']
        
        # Delete it
        response = self.client.delete(f'/api/todos/{todo_id}')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 200)
        self.assertTrue(data['success'])
        self.assertEqual(data['message'], 'Todo deleted successfully')
        
        # Verify it's gone
        get_response = self.client.get(f'/api/todos/{todo_id}')
        self.assertEqual(get_response.status_code, 404)
    
    def test_delete_todo_not_found(self):
        """Test deleting a non-existent todo"""
        response = self.client.delete('/api/todos/999')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 404)
        self.assertFalse(data['success'])
        self.assertEqual(data['error'], 'Todo not found')
    
    # Error Handler Tests
    
    def test_404_error_handler(self):
        """Test 404 error handler for non-existent endpoint"""
        response = self.client.get('/api/nonexistent')
        data = json.loads(response.data)
        
        self.assertEqual(response.status_code, 404)
        self.assertFalse(data['success'])
        self.assertEqual(data['error'], 'Endpoint not found')
    
    # Integration Tests
    
    def test_full_crud_workflow(self):
        """Test complete CRUD workflow"""
        # Create
        create_response = self.create_todo('Workflow Test', 'Testing CRUD')
        self.assertEqual(create_response.status_code, 201)
        created_data = json.loads(create_response.data)
        todo_id = created_data['data']['id']
        
        # Read
        read_response = self.client.get(f'/api/todos/{todo_id}')
        self.assertEqual(read_response.status_code, 200)
        
        # Update
        update_response = self.client.put(f'/api/todos/{todo_id}',
                                         data=json.dumps({'completed': True}),
                                         content_type='application/json')
        self.assertEqual(update_response.status_code, 200)
        
        # Delete
        delete_response = self.client.delete(f'/api/todos/{todo_id}')
        self.assertEqual(delete_response.status_code, 200)
        
        # Verify deletion
        verify_response = self.client.get(f'/api/todos/{todo_id}')
        self.assertEqual(verify_response.status_code, 404)
    
    def test_multiple_todos_management(self):
        """Test managing multiple todos"""
        # Create multiple todos
        self.create_todo('Todo 1')
        self.create_todo('Todo 2')
        self.create_todo('Todo 3')
        
        # Get all
        response = self.client.get('/api/todos')
        data = json.loads(response.data)
        
        self.assertEqual(len(data['data']), 3)
        
        # Update one
        todo_id = data['data'][0]['id']
        self.client.put(f'/api/todos/{todo_id}',
                       data=json.dumps({'completed': True}),
                       content_type='application/json')
        
        # Delete one
        self.client.delete(f'/api/todos/{todo_id}')
        
        # Verify count
        response = self.client.get('/api/todos')
        data = json.loads(response.data)
        self.assertEqual(len(data['data']), 2)


if __name__ == '__main__':
    # Run tests with verbose output
    unittest.main(verbosity=2)

# Made with Bob
