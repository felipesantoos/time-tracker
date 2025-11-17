# Time Tracker - Primeira Execução

## 🚀 Guia de Primeira Execução

### Passo 1: Verificar Pré-requisitos

```bash
# Verificar se Rust está instalado
cargo --version

# Se não estiver, instalar:
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env

# Verificar Node.js
node --version

# Se não estiver, instalar:
# macOS: brew install node
# ou baixe de https://nodejs.org/
```

### Passo 2: Instalar Dependências

```bash
cd /Users/felipesantos/Projects/timer
npm install
```

Isso vai instalar:
- React, TypeScript, Vite
- Tailwind CSS
- Lucide React (ícones)
- Sonner (notificações)
- Dependências Tauri

### Passo 3: Gerar Ícones Temporários (Opcional)

Para desenvolvimento, você pode pular este passo. O Tauri usará ícones padrão.

Para gerar ícones temporários:

```bash
# Instalar ImageMagick (se ainda não tiver)
brew install imagemagick

# Executar script
./generate-temp-icons.sh
```

**Para produção**, use ícones personalizados:
- Vá para https://icon.kitchen/
- Faça upload de uma imagem 512x512px
- Baixe os ícones para `src-tauri/icons/`

### Passo 4: Executar em Modo Desenvolvimento

```bash
npm run tauri:dev
```

Isso vai:
1. Iniciar servidor Vite (porta 1420)
2. Compilar código Rust
3. Abrir aplicação desktop
4. Ativar hot reload

**Primeira execução pode demorar 2-5 minutos** (compilando Rust).

### Passo 5: Testar Funcionalidades

#### 5.1 Criar um Projeto
1. Clique na aba **"Projetos"**
2. Clique em **"Novo Projeto"**
3. Digite um nome (ex: "Trabalho")
4. Escolha uma cor (ex: azul)
5. Opcionalmente defina um limite diário (ex: 240 minutos = 4 horas)
6. Clique em **"Criar"**

#### 5.2 Criar uma Tarefa
1. Clique na aba **"Tarefas"**
2. Clique em **"Nova Tarefa"**
3. Digite um nome (ex: "Desenvolver feature X")
4. Selecione o projeto criado
5. Escolha status (ex: "A Fazer")
6. Clique em **"Criar"**

#### 5.3 Usar o Cronômetro
1. Clique na aba **"Cronômetro"**
2. Selecione o projeto
3. Selecione a tarefa
4. Clique em **"Iniciar"**
5. Observe o tempo na barra de menus do Mac! ⏱️
6. Após alguns segundos, clique em **"Parar e Salvar"**

#### 5.4 Usar o Timer/Pomodoro
1. Clique na aba **"Timer"**
2. Configure tempos (opcional) clicando no ícone de engrenagem
3. Selecione modo **"Trabalho"**
4. Selecione projeto e tarefa
5. Clique em **"Iniciar"**
6. Aguarde a notificação quando terminar! 🔔

#### 5.5 Ver Estatísticas
1. Clique na aba **"Estatísticas"**
2. Veja suas sessões recentes
3. Observe o resumo geral

### Passo 6: Testar Controles da Janela

1. No topo, teste os botões de tamanho:
   - **Cheia**: Tela inteira
   - **1/2**: Metade da largura
   - **1/4**: Um quarto da tela
   - **Flutuante**: Volta ao tamanho padrão

2. Teste o botão **Pin**:
   - Ativa/desativa "sempre no topo"
   - Útil para manter o timer visível

### Passo 7: Build para Produção (Opcional)

```bash
npm run tauri:build
```

O instalador estará em:
```
src-tauri/target/release/bundle/dmg/Time Tracker_0.1.0_aarch64.dmg
```

## 📍 Localização dos Dados

Após a primeira execução, o banco de dados será criado em:

**macOS**:
```
~/Library/Application Support/com.felipesantos.time-tracker/timetracker.db
```

**Linux**:
```
~/.local/share/com.felipesantos.time-tracker/timetracker.db
```

**Windows**:
```
%APPDATA%\com.felipesantos.time-tracker\timetracker.db
```

## ✅ Checklist de Primeira Execução

- [ ] Rust instalado (`cargo --version`)
- [ ] Node.js instalado (`node --version`)
- [ ] Dependências instaladas (`npm install`)
- [ ] App abre sem erros (`npm run tauri:dev`)
- [ ] Projeto criado
- [ ] Tarefa criada
- [ ] Cronômetro testado
- [ ] Timer testado
- [ ] Tempo aparece na barra de menus
- [ ] Notificação funciona
- [ ] Estatísticas aparecem
- [ ] Controles da janela funcionam

## 🔧 Problemas Comuns

### App não compila

```bash
# Atualizar Rust
rustup update

# Limpar cache
rm -rf src-tauri/target node_modules
npm install
npm run tauri:dev
```

### Notificações não aparecem (macOS)

1. Preferências do Sistema → Notificações
2. Encontre "Time Tracker"
3. Ative "Permitir Notificações"

### Tempo não aparece na barra

- Certifique-se de que iniciou o cronômetro ou timer
- Verifique se o ícone do app está na barra de menus
- Tente fechar e reabrir o app

## 📚 Próximos Passos

Agora que testou tudo:

1. **Organize seus projetos**
   - Crie projetos para diferentes áreas
   - Defina limites diários realistas

2. **Adicione suas tarefas**
   - Liste tarefas do dia
   - Associe a projetos

3. **Comece a rastrear**
   - Use cronômetro para tarefas longas
   - Use timer/Pomodoro para foco intenso

4. **Revise estatísticas**
   - Veja quanto tempo gastou
   - Ajuste seus limites

## 🎯 Dicas de Uso

### Técnica Pomodoro
1. Configure 25min trabalho, 5min pausa
2. Trabalhe focado por 25 minutos
3. Faça pausa de 5 minutos
4. Após 4 pomodoros, pausa de 15 minutos

### Limites Diários
- Defina limites realistas (ex: 4-6h por projeto)
- Verde = tudo certo
- Amarelo = atenção (80% do limite)
- Vermelho = excedeu limite

### Always on Top
- Ative quando quiser o timer sempre visível
- Útil durante sessões de trabalho focado

## 🆘 Precisa de Ajuda?

- **Documentação**: Veja `README.md` e `SETUP_GUIDE.md`
- **Problemas**: Consulte `TROUBLESHOOTING.md`
- **Features**: Veja lista completa em `FEATURES.md`

---

**Boa sorte com seu time tracking!** ⏱️🚀

**Felipe Santos** © 2025

