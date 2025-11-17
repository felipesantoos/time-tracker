# Time Tracker - Guia de Configuração

## Requisitos

- **Rust**: Instale de [rustup.rs](https://rustup.rs/)
- **Node.js**: Versão 18 ou superior
- **Xcode Command Line Tools** (macOS): `xcode-select --install`

## Instalação

### 1. Instalar Rust

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
```

### 2. Instalar dependências do Node

```bash
cd /Users/felipesantos/Projects/timer
npm install
```

### 3. Gerar ícones (temporário)

Para testes, você pode usar ícones temporários. Para produção, crie ícones personalizados:

```bash
# Crie uma imagem PNG de 512x512px com o ícone do app
# Use uma ferramenta online como: https://icon.kitchen/

# Depois coloque os ícones na pasta src-tauri/icons/:
# - icon.icns (macOS)
# - icon.ico (Windows)
# - 32x32.png, 128x128.png, 128x128@2x.png (várias plataformas)
# - icon.png (system tray)
```

### 4. Desenvolvimento

```bash
npm run tauri:dev
```

Isso iniciará:
- Servidor de desenvolvimento Vite na porta 1420
- Aplicação Tauri com hot reload

### 5. Build para Produção

```bash
npm run tauri:build
```

O instalador estará em `src-tauri/target/release/bundle/`:
- **macOS**: `dmg/Time Tracker_0.1.0_aarch64.dmg` ou `Time Tracker_0.1.0_x64.dmg`
- **Windows**: `msi/Time Tracker_0.1.0_x64.msi`
- **Linux**: `deb/time-tracker-app_0.1.0_amd64.deb` ou `appimage/time-tracker-app_0.1.0_amd64.AppImage`

## Estrutura do Banco de Dados

O app cria automaticamente um banco SQLite em:
- **macOS**: `~/Library/Application Support/com.felipesantos.time-tracker/timetracker.db`
- **Windows**: `%APPDATA%\com.felipesantos.time-tracker\timetracker.db`
- **Linux**: `~/.local/share/com.felipesantos.time-tracker/timetracker.db`

As tabelas são criadas automaticamente na primeira execução.

## Funcionalidades

### Cronômetro
- Inicie, pause e resete o cronômetro
- Associe a projetos e tarefas
- O tempo é salvo automaticamente no banco

### Timer/Pomodoro
- Configurável (padrão: 25min trabalho, 5min pausa, 15min pausa longa)
- Notificações e som ao terminar
- Sequência automática de pomodoros

### Projetos
- Crie projetos com cores personalizadas
- Defina limites diários (em minutos)
- Visualize progresso em tempo real
- Alertas ao atingir 80% e 100% do limite

### Tarefas
- Crie tarefas associadas a projetos
- Status: A Fazer, Em Progresso, Concluído
- Marque rapidamente como concluída

### Estatísticas
- Visualize sessões recentes
- Resumo geral de projetos, tarefas e tempo
- Histórico completo de sessões

### System Tray (Menu Bar)
- Ícone sempre visível na barra do Mac
- Mostra tempo atual do timer/cronômetro
- Click para mostrar/esconder janela
- Menu de contexto com ações rápidas

## Atalhos

- **Always on Top**: Use o botão de pin nos controles da janela
- **Redimensionar**: Use os botões de tamanho (Cheia, 1/2, 1/4, Flutuante)

## Solução de Problemas

### Erro ao compilar Rust

Se encontrar erros ao compilar:

```bash
# Atualize o Rust
rustup update

# No macOS, instale/atualize Xcode Command Line Tools
xcode-select --install
```

### App não inicia

Verifique os logs:
- **macOS**: Console.app → filtrar por "Time Tracker"
- **Linux**: Execute via terminal para ver erros

### Banco de dados corrompido

Se o app não funcionar corretamente:

```bash
# Remova o banco e ele será recriado
# macOS:
rm ~/Library/Application\ Support/com.felipesantos.time-tracker/timetracker.db

# Linux:
rm ~/.local/share/com.felipesantos.time-tracker/timetracker.db
```

## Desenvolvimento

### Estrutura do Código

```
timer/
├── src/                      # Frontend React
│   ├── components/          # Componentes UI
│   ├── lib/                 # Utilitários e helpers
│   └── App.tsx              # App principal
├── src-tauri/               # Backend Rust
│   ├── src/
│   │   ├── db.rs           # Operações SQLite
│   │   ├── tray.rs         # System tray
│   │   └── lib.rs          # Comandos Tauri
│   └── tauri.conf.json     # Configuração Tauri
└── package.json
```

### Adicionar Novos Comandos Tauri

1. Defina a função em `src-tauri/src/lib.rs` ou módulos:

```rust
#[tauri::command]
async fn meu_comando(param: String) -> Result<String, String> {
    Ok(format!("Resultado: {}", param))
}
```

2. Registre no `invoke_handler`:

```rust
.invoke_handler(tauri::generate_handler![
    meu_comando,
    // ... outros comandos
])
```

3. Use no frontend:

```typescript
import { invoke } from "@tauri-apps/api/core";

const resultado = await invoke<string>("meu_comando", { param: "valor" });
```

## Contribuindo

Sinta-se livre para abrir issues ou pull requests!

## Licença

MIT License - Felipe Santos © 2025

