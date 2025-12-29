@echo off
echo ========================================
echo  Tutor Landing Page - Deployment Setup
echo ========================================
echo.

echo Step 1: Checking Git status...
git status
echo.

echo Step 2: Setting up GitHub remote...
echo.
echo IMPORTANT: Make sure you've created the repository at:
echo https://github.com/2DAy1/tutor-landing-page
echo.
echo Press any key after creating the repository...
pause

echo.
echo Adding remote origin...
git remote remove origin 2>nul
git remote add origin https://github.com/2DAy1/tutor-landing-page.git

echo.
echo Renaming branch to main...
git branch -M main

echo.
echo Pushing to GitHub...
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo  SUCCESS! Code pushed to GitHub!
    echo ========================================
    echo.
    echo Repository: https://github.com/2DAy1/tutor-landing-page
    echo.
    echo Next steps:
    echo 1. Go to https://vercel.com
    echo 2. Sign in with GitHub
    echo 3. Click "Add New Project"
    echo 4. Import: 2DAy1/tutor-landing-page
    echo 5. Click Deploy!
    echo.
) else (
    echo.
    echo ========================================
    echo  ERROR: Failed to push to GitHub
    echo ========================================
    echo.
    echo Possible issues:
    echo - Repository doesn't exist yet
    echo - Not authenticated with GitHub
    echo - No write permissions
    echo.
    echo Create repository at: https://github.com/new
    echo Name: tutor-landing-page
    echo Owner: 2DAy1
    echo.
)

pause

