@echo off
chcp 65001 >nul
echo ===================================================
echo   正在启动《苏学奇遇记》(江苏幼~六年级游戏化学习)
echo ===================================================
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo 未检测到 Node.js，正在直接用浏览器打开【免安装单文件完整版】...
    start "" "%~dp0双击直接玩_免安装单文件版.html"
    exit /b 0
)
if not exist "%~dp0node_modules" (
    echo 首次运行，正在安装依赖...
    call npm install
)
echo 正在启动本地服务并打开浏览器 http://localhost:4173 ...
start "" "http://localhost:4173"
call npx vite --port 4173 --host 127.0.0.1
pause
