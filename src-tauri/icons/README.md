# Ícones do Time Tracker

## Gerando Ícones

Para gerar os ícones necessários para todas as plataformas:

### Opção 1: Usar ferramenta online (Recomendado)

1. Vá para [icon.kitchen](https://icon.kitchen/)
2. Faça upload de uma imagem PNG 512x512px
3. Selecione "Desktop App Icons"
4. Baixe o pacote completo
5. Extraia os arquivos para esta pasta

### Opção 2: Usar Tauri Icon

```bash
# Instale o cargo-tauri se ainda não tiver
cargo install tauri-cli

# Coloque uma imagem app-icon.png (1024x1024px ou maior) nesta pasta
# Execute:
cargo tauri icon app-icon.png
```

## Ícones Necessários

Esta pasta deve conter:

- `icon.icns` - macOS app icon
- `icon.ico` - Windows app icon
- `icon.png` - System tray icon (512x512px)
- `32x32.png` - Small icon
- `128x128.png` - Medium icon
- `128x128@2x.png` - Retina medium icon

## Temporário para Desenvolvimento

Durante o desenvolvimento, você pode usar ícones placeholder. O Tauri usará ícones padrão se os arquivos não existirem.

Para produção, substitua pelos ícones reais do seu app.

## Design Sugerido

- Ícone simples e reconhecível
- Cores: Azul/Índigo (combina com o tema do app)
- Símbolo: Relógio, cronômetro, ou timer
- Fundo transparente para melhor integração

