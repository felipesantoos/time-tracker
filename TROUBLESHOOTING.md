# Time Tracker - Solução de Problemas

## Problemas Comuns e Soluções

### 🔧 Instalação e Compilação

#### Erro: "command not found: cargo" ou "command not found: rustc"

**Problema**: Rust não está instalado.

**Solução**:
```bash
# Instalar Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env

# Verificar instalação
cargo --version
rustc --version
```

#### Erro: "xcrun: error: invalid active developer path"

**Problema**: Xcode Command Line Tools não instaladas (macOS).

**Solução**:
```bash
xcode-select --install
```

#### Erro ao compilar dependências Rust

**Problema**: Rust desatualizado ou dependências conflitantes.

**Solução**:
```bash
# Atualizar Rust
rustup update

# Limpar cache e rebuild
cd /Users/felipesantos/Projects/timer
rm -rf src-tauri/target
npm run tauri:build
```

#### Erro: "failed to load SQLite plugin"

**Problema**: Plugin SQLite não foi compilado corretamente.

**Solução**:
```bash
# Rebuild completo
cd /Users/felipesantos/Projects/timer
rm -rf node_modules src-tauri/target
npm install
npm run tauri:dev
```

### 🖼️ Ícones

#### Erro: "icon file not found"

**Problema**: Ícones não foram gerados.

**Solução**:
```bash
# Opção 1: Gerar ícones temporários (requer ImageMagick)
brew install imagemagick
./generate-temp-icons.sh

# Opção 2: Usar ferramenta online
# 1. Vá para https://icon.kitchen/
# 2. Gere ícones para desktop app
# 3. Coloque em src-tauri/icons/

# Opção 3: Usar cargo tauri icon
# 1. Crie uma imagem PNG 1024x1024px
# 2. Execute:
cargo tauri icon caminho/para/sua/imagem.png
```

### 🗄️ Banco de Dados

#### App não salva dados

**Problema**: Permissões ou banco corrompido.

**Solução**:
```bash
# Localizar o banco
# macOS: ~/Library/Application Support/com.felipesantos.time-tracker/
# Linux: ~/.local/share/com.felipesantos.time-tracker/
# Windows: %APPDATA%\com.felipesantos.time-tracker\

# Remover banco (será recriado)
rm ~/Library/Application\ Support/com.felipesantos.time-tracker/timetracker.db

# Reabrir o app
```

#### Erro: "database is locked"

**Problema**: Múltiplas instâncias ou processo travado.

**Solução**:
```bash
# Feche todas as instâncias do app
killall "Time Tracker"

# Ou remova o lock
rm ~/Library/Application\ Support/com.felipesantos.time-tracker/timetracker.db-wal
rm ~/Library/Application\ Support/com.felipesantos.time-tracker/timetracker.db-shm
```

### 🔔 Notificações

#### Notificações não aparecem

**Problema**: Permissões não concedidas.

**Solução (macOS)**:
1. Abra Preferências do Sistema
2. Notificações e Foco
3. Encontre "Time Tracker"
4. Ative "Permitir Notificações"

**Solução (Linux)**:
```bash
# Instalar libnotify se necessário
sudo apt install libnotify-bin
```

#### Som não toca

**Problema**: Audio backend não disponível.

**Solução**:
- Verifique se o sistema tem saída de áudio ativa
- Teste som do sistema
- Reinicie o app

### 🪟 Interface

#### Janela não aparece

**Problema**: Janela pode estar fora da tela visível.

**Solução**:
1. Feche o app
2. Remova configurações salvas:
```bash
# Limpar localStorage (requer rebuild)
rm -rf ~/Library/Application\ Support/com.felipesantos.time-tracker/
```
3. Reabra o app

#### Texto cortado ou interface quebrada

**Problema**: Cache do navegador ou resolução muito baixa.

**Solução**:
- Use janela maior (mínimo 350x400)
- Limpe cache: Cmd+Shift+R (macOS)
- Rebuild: `npm run tauri:build`

### ⏱️ Timer/Cronômetro

#### Tempo não aparece na barra de menus

**Problema**: System tray não inicializou.

**Solução**:
```bash
# Verifique logs do app
# No desenvolvimento:
npm run tauri:dev

# Procure por erros relacionados a "tray"
```

#### Tempo não salva

**Problema**: Sessão não foi finalizada corretamente.

**Solução**:
- Sempre use "Parar e Salvar" no cronômetro
- No timer, deixe ele completar ou pause antes de fechar
- Verifique se projeto/tarefa estão selecionados

### 📊 Estatísticas

#### Estatísticas não aparecem

**Problema**: Nenhuma sessão foi salva ainda.

**Solução**:
1. Use o cronômetro ou timer
2. Complete uma sessão
3. Salve usando "Parar e Salvar"
4. Vá para aba Estatísticas

#### Tempo hoje não atualiza

**Problema**: Cache ou cálculo não atualizado.

**Solução**:
- Troque de aba e volte
- Feche e reabra o app
- Verifique se o horário do sistema está correto

### 🚀 Performance

#### App lento ou travando

**Problema**: Muitas sessões no banco ou memória insuficiente.

**Solução**:
```bash
# Verificar tamanho do banco
ls -lh ~/Library/Application\ Support/com.felipesantos.time-tracker/

# Se muito grande (>100MB), considere limpar sessões antigas
# (feature de limpeza pode ser adicionada no futuro)

# Por enquanto, backup e recreate:
mv timetracker.db timetracker.db.backup
# Reabra o app
```

#### Uso alto de CPU

**Problema**: Timer atualizando muito frequentemente.

**Solução**:
- Normal usar ~1-2% de CPU com timer ativo
- Se > 10%, feche e reabra o app
- Verifique outros processos

### 🔄 Atualizações

#### Como atualizar o app

**Solução**:
```bash
cd /Users/felipesantos/Projects/timer

# Puxar últimas mudanças
git pull

# Reinstalar dependências
npm install

# Rebuild
npm run tauri:build

# Instalar novo .dmg (macOS)
```

### 📝 Logs e Debug

#### Como ver logs detalhados

**Desenvolvimento**:
```bash
npm run tauri:dev
# Logs aparecem no terminal
```

**Produção (macOS)**:
1. Abra Console.app
2. Pesquise por "Time Tracker"
3. Veja logs em tempo real

**Produção (Linux)**:
```bash
# Execute via terminal
./time-tracker-app
```

### 🆘 Ainda com Problemas?

Se nenhuma solução acima funcionou:

1. **Collect informações**:
   - Versão do SO
   - Versão do Rust (`rustc --version`)
   - Versão do Node (`node --version`)
   - Mensagem de erro completa
   - Passos para reproduzir

2. **Reset completo**:
```bash
cd /Users/felipesantos/Projects/timer
rm -rf node_modules src-tauri/target
rm -rf ~/Library/Application\ Support/com.felipesantos.time-tracker/
npm install
npm run tauri:dev
```

3. **Abra uma issue** no repositório com as informações coletadas

## Comandos Úteis

```bash
# Verificar instalação
cargo --version
rustc --version
node --version
npm --version

# Limpar tudo
rm -rf node_modules src-tauri/target
npm install

# Build release
npm run tauri:build

# Dev mode com logs
npm run tauri:dev

# Localizar banco de dados
# macOS:
open ~/Library/Application\ Support/com.felipesantos.time-tracker/

# Verificar permissões
ls -la ~/Library/Application\ Support/com.felipesantos.time-tracker/
```

---

**Precisa de mais ajuda?** Abra uma issue no GitHub ou consulte a documentação oficial do Tauri: https://tauri.app/

