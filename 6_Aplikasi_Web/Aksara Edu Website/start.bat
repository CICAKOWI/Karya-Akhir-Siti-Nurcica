@echo off
echo ========================================
echo   Aksara Sunda - Menjalankan Server...
echo ========================================

REM === BACKEND (model: MobileNetV2 seed 44, Keras) ===
start "Backend - FastAPI" cmd /k "cd /d "%~dp0backend" && python -m uvicorn main:app --reload --port 8000"

timeout /t 3 /nobreak >nul

REM === FRONTEND ===
start "Frontend - Vite" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo   Frontend : http://localhost:8443
echo   Backend  : http://localhost:8000
echo   Cek model: http://localhost:8000/health   (lihat field model_klasifikasi)
echo   API Docs : http://localhost:8000/docs
echo ========================================
