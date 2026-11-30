@echo off
cd /d "%~dp0"
echo Abra http://127.0.0.1:4174/ no navegador.
echo Para encerrar, pressione Ctrl+C.
python -m http.server 4174 --bind 127.0.0.1
