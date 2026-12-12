@echo off
REM Double-click this file to install the test browser (first time only) and run all 30 test cases.
cd /d "%~dp0"
echo.
echo === Step 1/2: installing the Chromium browser for Playwright (first run only) ===
call npx.cmd playwright install chromium
echo.
echo === Step 2/2: running the 30 SauceDemo test cases ===
call npm.cmd test
echo.
echo === Done. Results: reports\execution-results.md   Screenshots: evidence\ ===
pause
