@echo off
echo ========================================
echo GitHub Repository Push Script
echo ========================================
echo.
echo This script will push your code to GitHub.
echo.
echo IMPORTANT: Before running this script, you must:
echo 1. Create a new repository on GitHub named "bob-todo-app"
echo 2. Do NOT initialize it with README, .gitignore, or license
echo.
echo Press any key to continue after creating the repository...
pause >nul
echo.

set /p username="Enter your GitHub username: "
echo.

echo Adding GitHub remote...
git remote add origin https://github.com/%username%/bob-todo-app.git
if errorlevel 1 (
    echo Remote already exists, updating URL...
    git remote set-url origin https://github.com/%username%/bob-todo-app.git
)

echo.
echo Pushing to GitHub...
git push -u origin master

if errorlevel 1 (
    echo.
    echo ========================================
    echo Push failed! Common solutions:
    echo ========================================
    echo 1. If authentication failed:
    echo    - You may need to use a Personal Access Token instead of password
    echo    - Go to: GitHub Settings ^> Developer settings ^> Personal access tokens
    echo    - Generate a new token with 'repo' scope
    echo    - Use the token as your password when prompted
    echo.
    echo 2. If branch name issue:
    echo    - Try: git push -u origin main
    echo.
    echo 3. If remote already exists:
    echo    - Try: git remote remove origin
    echo    - Then run this script again
    echo.
) else (
    echo.
    echo ========================================
    echo SUCCESS! Your code is now on GitHub!
    echo ========================================
    echo.
    echo Repository URL: https://github.com/%username%/bob-todo-app
    echo.
    echo Next steps:
    echo 1. Visit your repository on GitHub
    echo 2. The README.md will be displayed automatically
    echo 3. Share the repository URL with others
    echo.
)

echo.
pause

@REM Made with Bob
