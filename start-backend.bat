@echo off
echo ========================================
echo  Tamil Nadu Bus Tracking System
echo  Mobile GPS Tracking Backend Server
echo ========================================
echo.

REM Get local IP address
echo Finding your computer's IP address...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
    set IP=%%a
    goto :found
)
:found
set IP=%IP:~1%
echo Your IP Address: %IP%
echo.

echo Starting Spring Boot backend...
echo Backend will be accessible at:
echo   - Desktop: http://localhost:8081
echo   - Mobile:  http://%IP%:8081/track.html
echo.
echo Press Ctrl+C to stop the server
echo.

cd backend
mvn spring-boot:run

pause
