#!/bin/bash

# Script para gerar ícones temporários para desenvolvimento
# Para produção, use ícones personalizados

echo "Gerando ícones temporários para desenvolvimento..."

ICONS_DIR="src-tauri/icons"
mkdir -p "$ICONS_DIR"

# Verificar se ImageMagick está instalado
if ! command -v convert &> /dev/null; then
    echo "ImageMagick não encontrado. Instalando via Homebrew..."
    if command -v brew &> /dev/null; then
        brew install imagemagick
    else
        echo "Por favor, instale o ImageMagick manualmente:"
        echo "brew install imagemagick"
        exit 1
    fi
fi

# Criar um ícone temporário simples com ImageMagick
# Círculo azul com um relógio simplificado
convert -size 512x512 xc:none \
    -fill "#3b82f6" -draw "circle 256,256 256,50" \
    -fill white -stroke white -strokewidth 8 \
    -draw "line 256,256 256,150" \
    -draw "line 256,256 350,256" \
    "$ICONS_DIR/icon.png"

# Gerar tamanhos específicos
convert "$ICONS_DIR/icon.png" -resize 32x32 "$ICONS_DIR/32x32.png"
convert "$ICONS_DIR/icon.png" -resize 128x128 "$ICONS_DIR/128x128.png"
convert "$ICONS_DIR/icon.png" -resize 256x256 "$ICONS_DIR/128x128@2x.png"

# Gerar ícones para diferentes plataformas
# macOS ICNS
if command -v iconutil &> /dev/null; then
    echo "Gerando ícone macOS (.icns)..."
    
    # Criar iconset temporário
    ICONSET_DIR="$ICONS_DIR/icon.iconset"
    mkdir -p "$ICONSET_DIR"
    
    convert "$ICONS_DIR/icon.png" -resize 16x16 "$ICONSET_DIR/icon_16x16.png"
    convert "$ICONS_DIR/icon.png" -resize 32x32 "$ICONSET_DIR/icon_16x16@2x.png"
    convert "$ICONS_DIR/icon.png" -resize 32x32 "$ICONSET_DIR/icon_32x32.png"
    convert "$ICONS_DIR/icon.png" -resize 64x64 "$ICONSET_DIR/icon_32x32@2x.png"
    convert "$ICONS_DIR/icon.png" -resize 128x128 "$ICONSET_DIR/icon_128x128.png"
    convert "$ICONS_DIR/icon.png" -resize 256x256 "$ICONSET_DIR/icon_128x128@2x.png"
    convert "$ICONS_DIR/icon.png" -resize 256x256 "$ICONSET_DIR/icon_256x256.png"
    convert "$ICONS_DIR/icon.png" -resize 512x512 "$ICONSET_DIR/icon_256x256@2x.png"
    convert "$ICONS_DIR/icon.png" -resize 512x512 "$ICONSET_DIR/icon_512x512.png"
    convert "$ICONS_DIR/icon.png" -resize 1024x1024 "$ICONSET_DIR/icon_512x512@2x.png"
    
    iconutil -c icns "$ICONSET_DIR" -o "$ICONS_DIR/icon.icns"
    rm -rf "$ICONSET_DIR"
fi

# Windows ICO (requer ImageMagick)
echo "Gerando ícone Windows (.ico)..."
convert "$ICONS_DIR/icon.png" \
    \( -clone 0 -resize 256x256 \) \
    \( -clone 0 -resize 128x128 \) \
    \( -clone 0 -resize 64x64 \) \
    \( -clone 0 -resize 48x48 \) \
    \( -clone 0 -resize 32x32 \) \
    \( -clone 0 -resize 16x16 \) \
    -delete 0 "$ICONS_DIR/icon.ico"

echo "✅ Ícones temporários gerados com sucesso!"
echo ""
echo "⚠️  IMPORTANTE: Estes são ícones temporários para desenvolvimento."
echo "Para produção, substitua por ícones personalizados profissionais."
echo ""
echo "Você pode usar:"
echo "  - https://icon.kitchen/ (recomendado)"
echo "  - cargo tauri icon <sua-imagem.png>"

