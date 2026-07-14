@echo off
cd /d "%~dp0.."
"C:\Program Files\nodejs\node.exe" "scripts\serve-dist.mjs" 3000 > "serve.out.log" 2> "serve.err.log"
