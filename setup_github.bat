@echo off
echo Setting up GitHub repository...
echo.
echo Make sure you've created the repository at: https://github.com/2DAy1/tutor-landing-page
echo.
pause

git remote add origin https://github.com/2DAy1/tutor-landing-page.git
git branch -M main
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo Success! Your code is now on GitHub!
    echo Repository: https://github.com/2DAy1/tutor-landing-page
) else (
    echo.
    echo Error pushing to GitHub. Make sure:
    echo 1. Repository exists at https://github.com/2DAy1/tutor-landing-page
    echo 2. You're authenticated with GitHub
    echo 3. You have write access to the repository
)

pause

