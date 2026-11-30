@echo off
setlocal
for %%B in ("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Google\Chrome\Application\chrome.exe") do (
  if exist "%%~B" (
    for %%F in ("%~dp0dist\*.html") do if /i not "%%~nxF"=="index.html" start "" "%%~B" --app="file:///%%~fF"
    exit /b
  )
)
for %%F in ("%~dp0dist\*.html") do if /i not "%%~nxF"=="index.html" start "" "%%~fF"
