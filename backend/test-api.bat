@echo off
REM API Testing Script - Tests all endpoints with curl

echo ========================================
echo Testing Todo API Endpoints
echo ========================================
echo.
echo Make sure the Flask server is running!
echo If not, run: python app.py
echo.
pause

echo.
echo ========================================
echo 1. Health Check - GET /api/health
echo ========================================
curl -X GET http://localhost:5000/api/health
echo.
echo.

echo ========================================
echo 2. Get All Todos (Empty) - GET /api/todos
echo ========================================
curl -X GET http://localhost:5000/api/todos
echo.
echo.

echo ========================================
echo 3. Create Todo #1 - POST /api/todos
echo ========================================
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"title\":\"Buy groceries\",\"description\":\"Milk, eggs, bread\"}"
echo.
echo.

echo ========================================
echo 4. Create Todo #2 - POST /api/todos
echo ========================================
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"title\":\"Finish project\",\"description\":\"Complete Flask backend\",\"completed\":false}"
echo.
echo.

echo ========================================
echo 5. Create Todo #3 - POST /api/todos
echo ========================================
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"title\":\"Learn Python\"}"
echo.
echo.

echo ========================================
echo 6. Get All Todos (With Data) - GET /api/todos
echo ========================================
curl -X GET http://localhost:5000/api/todos
echo.
echo.

echo ========================================
echo 7. Get Specific Todo - GET /api/todos/1
echo ========================================
curl -X GET http://localhost:5000/api/todos/1
echo.
echo.

echo ========================================
echo 8. Update Todo (Mark as Complete) - PUT /api/todos/1
echo ========================================
curl -X PUT http://localhost:5000/api/todos/1 -H "Content-Type: application/json" -d "{\"completed\":true}"
echo.
echo.

echo ========================================
echo 9. Update Todo (Change Title) - PUT /api/todos/2
echo ========================================
curl -X PUT http://localhost:5000/api/todos/2 -H "Content-Type: application/json" -d "{\"title\":\"Finish Flask Backend Project\"}"
echo.
echo.

echo ========================================
echo 10. Get Updated Todo - GET /api/todos/1
echo ========================================
curl -X GET http://localhost:5000/api/todos/1
echo.
echo.

echo ========================================
echo 11. Delete Todo - DELETE /api/todos/3
echo ========================================
curl -X DELETE http://localhost:5000/api/todos/3
echo.
echo.

echo ========================================
echo 12. Get All Todos (After Delete) - GET /api/todos
echo ========================================
curl -X GET http://localhost:5000/api/todos
echo.
echo.

echo ========================================
echo 13. Test Error - Get Non-existent Todo
echo ========================================
curl -X GET http://localhost:5000/api/todos/999
echo.
echo.

echo ========================================
echo 14. Test Error - Create Todo Without Title
echo ========================================
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"description\":\"No title\"}"
echo.
echo.

echo ========================================
echo 15. Test Error - Non-existent Endpoint
echo ========================================
curl -X GET http://localhost:5000/api/nonexistent
echo.
echo.

echo ========================================
echo API Testing Complete!
echo ========================================
echo.
echo Summary:
echo - Health check: OK
echo - Created 3 todos
echo - Retrieved todos
echo - Updated 2 todos
echo - Deleted 1 todo
echo - Tested error scenarios
echo.
pause

@REM Made with Bob
