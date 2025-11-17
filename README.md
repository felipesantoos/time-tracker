# Time Tracker App

Sistema desktop de registro de tempo com cronômetro, timer/pomodoro configurável, gerenciamento de projetos/tarefas e limites diários.

## Funcionalidades

- ⏱️ **Cronômetro**: Registre o tempo gasto em tarefas com precisão
- ⏲️ **Timer/Pomodoro**: Timer configurável com técnica Pomodoro
- 📊 **Projetos e Tarefas**: Organize seu trabalho por projetos e tarefas
- ⏰ **Limites Diários**: Defina e monitore limites de tempo por projeto
- 📌 **Always on Top**: Mantenha a janela visível sobre outras aplicações
- 🖥️ **Menu Bar**: Tempo visível na barra de menus do Mac
- 🔔 **Notificações**: Alertas quando timers terminarem

## Pré-requisitos

1. **Rust**: Instale de [rustup.rs](https://rustup.rs/)
2. **Node.js**: Versão 18 ou superior

## Instalação

1. **Instalar Rust (se necessário):**
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
```

2. **Instalar dependências:**
```bash
npm install
```

3. **Executar em desenvolvimento:**
```bash
npm run tauri:dev
```

⚠️ **Primeira compilação pode demorar 2-5 minutos** (compilando Rust)

3. **Build para produção:**
```bash
npm run tauri:build
```

O instalador estará em `src-tauri/target/release/bundle/`:
- macOS: `.dmg` file
- Windows: `.exe` installer
- Linux: `.AppImage` ou `.deb`

## Uso

1. **Cronômetro**: Inicie o cronômetro e associe a uma tarefa
2. **Timer**: Configure o tempo de trabalho e pausas (padrão Pomodoro: 25/5/15)
3. **Projetos**: Crie projetos e defina limites diários opcionais
4. **Tarefas**: Adicione tarefas aos projetos
5. **Menu Bar**: Visualize o tempo atual na barra de menus

## Tech Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Desktop**: Tauri 2 (Rust)
- **Database**: SQLite
- **Notificações**: Sistema nativo

## Autor

Felipe Santos

