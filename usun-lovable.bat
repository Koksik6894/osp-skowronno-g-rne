@echo off
rem Uruchom w glownym folderze projektu, PO rozpakowaniu paczki.
if exist .lovable rmdir /s /q .lovable
if exist AGENTS.md del /q AGENTS.md
if exist src\lib\lovable-error-reporting.ts del /q src\lib\lovable-error-reporting.ts
echo Usunieto pliki Lovable. Teraz uruchom: npm install (albo bun install)
pause
