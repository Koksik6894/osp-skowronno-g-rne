#!/bin/sh
# Uruchom w głównym folderze projektu, PO rozpakowaniu paczki.
rm -rf .lovable
rm -f AGENTS.md
rm -f src/lib/lovable-error-reporting.ts
echo "Usunięto pliki Lovable. Teraz uruchom: npm install (albo bun install)"
