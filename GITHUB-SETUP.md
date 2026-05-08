# GitHub Setup Guide

## Create and Push to GitHub Repository

Follow these steps to create a GitHub repository and push your code.

### Step 1: Create Repository on GitHub

1. Go to https://github.com
2. Click the "+" icon in the top right
3. Select "New repository"
4. Fill in the details:
   - **Repository name:** `bob-todo-app`
   - **Description:** "Full-stack todo application with Flask backend and vanilla JavaScript frontend"
   - **Visibility:** Public or Private (your choice)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### Step 2: Add Remote and Push

After creating the repository, GitHub will show you commands. Use these:

```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app

# Add the remote repository
git remote add origin https://github.com/YOUR-USERNAME/bob-todo-app.git

# Verify the remote was added
git remote -v

# Push to GitHub
git push -u origin master
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### Step 3: Verify

1. Refresh your GitHub repository page
2. You should see all 31 files
3. The README.md will be displayed on the main page

## Alternative: Using GitHub CLI

If you have GitHub CLI installed:

```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app

# Create repository and push
gh repo create bob-todo-app --public --source=. --remote=origin --push
```

## Alternative: Using SSH

If you prefer SSH over HTTPS:

```cmd
cd C:\Users\Ezgi.Esen\Downloads\todo-app

# Add remote with SSH
git remote add origin git@github.com:YOUR-USERNAME/bob-todo-app.git

# Push
git push -u origin master
```

## Troubleshooting

### Authentication Required

If prompted for credentials:
- **Username:** Your GitHub username
- **Password:** Use a Personal Access Token (not your password)

To create a Personal Access Token:
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Click "Generate new token"
3. Select scopes: `repo` (full control of private repositories)
4. Copy the token and use it as your password

### Branch Name

If GitHub uses `main` instead of `master`:

```cmd
# Rename branch
git branch -M main

# Push
git push -u origin main
```

## What Will Be Pushed

All 31 files including:
- ✅ Complete Flask backend with tests
- ✅ Modern JavaScript frontend
- ✅ Comprehensive documentation
- ✅ Setup scripts
- ✅ .gitignore file
- ✅ README.md (project description)

## Repository Features to Enable

After pushing, consider enabling:

1. **GitHub Pages** (for frontend hosting)
   - Settings → Pages
   - Source: Deploy from branch
   - Branch: master, folder: /frontend

2. **Issues** (for bug tracking)
   - Already enabled by default

3. **Actions** (for CI/CD)
   - Can add automated testing later

## Repository URL

After creation, your repository will be at:
```
https://github.com/YOUR-USERNAME/bob-todo-app
```

## Clone URL

Others can clone your repository with:
```cmd
git clone https://github.com/YOUR-USERNAME/bob-todo-app.git
```

## README.md Preview

The README.md already exists in your project and includes:
- Project overview
- Features list
- Quick start guide
- Technology stack
- API documentation
- Setup instructions
- Troubleshooting
- Future enhancements

It will be automatically displayed on your GitHub repository homepage!