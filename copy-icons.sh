#!/bin/bash

# Script para copiar ícones temporariamente do projeto storage

echo "Copiando ícones do projeto storage..."

# Copiar ícones necessários
cp /Users/felipesantos/Projects/storage/src-tauri/icons/icon.png src-tauri/icons/
cp /Users/felipesantos/Projects/storage/src-tauri/icons/32x32.png src-tauri/icons/
cp /Users/felipesantos/Projects/storage/src-tauri/icons/128x128.png src-tauri/icons/
cp /Users/felipesantos/Projects/storage/src-tauri/icons/128x128@2x.png src-tauri/icons/

echo "✅ Ícones copiados com sucesso!"
echo ""
echo "Agora execute: npm run tauri:dev"
