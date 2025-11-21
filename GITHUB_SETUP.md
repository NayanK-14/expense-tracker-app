# GitHub Setup Instructions

## Step-by-Step Guide to Upload to GitHub

### Step 1: Navigate to Project Root
```powershell
cd C:\Users\Nayan\expense-tracker-app
```

### Step 2: Initialize Git Repository
```powershell
git init
```

### Step 3: Add All Files
```powershell
git add .
```

### Step 4: Make Your First Commit
```powershell
git commit -m "Initial commit: Full stack expense tracker application"
```

### Step 5: Create GitHub Repository

1. Go to https://github.com and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Enter repository name (e.g., "expense-tracker")
5. **DO NOT** check "Initialize with README" (we already have one)
6. Click **"Create repository"**

### Step 6: Connect and Push to GitHub

After creating the repository, GitHub will show you commands. Use these:

```powershell
# Add remote (replace YOUR_USERNAME and REPO_NAME with your actual values)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

### Example:
If your GitHub username is `johndoe` and repository name is `expense-tracker`:
```powershell
git remote add origin https://github.com/johndoe/expense-tracker.git
git branch -M main
git push -u origin main
```

### Step 7: Verify Upload

1. Go to your GitHub repository page
2. You should see all your files there
3. The README.md will be displayed on the repository homepage

## Important Notes

✅ **Safe to commit:**
- All source code files
- `package.json` files
- `.env.example` file
- Configuration files (tsconfig.json, etc.)

❌ **Already excluded (in .gitignore):**
- `node_modules/` folders
- `.env` files (sensitive data)
- `*.db` database files
- Build outputs (`dist/` folders)
- Log files

## Future Updates

To push future changes:
```powershell
git add .
git commit -m "Description of your changes"
git push
```


