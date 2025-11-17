# Time Tracker - Funcionalidades Completas

## 🎯 Visão Geral

Sistema desktop completo para registro e gerenciamento de tempo, com suporte a cronômetro, timer Pomodoro, projetos, tarefas e limites diários.

## ⏱️ Cronômetro

### Funcionalidades
- ✅ Iniciar/Pausar/Resetar cronômetro
- ✅ Contador preciso (atualização a cada segundo)
- ✅ Associação a projetos e tarefas
- ✅ Salvar sessão automaticamente
- ✅ Tempo visível na barra de menus do Mac
- ✅ Histórico de todas as sessões

### Interface
- Display grande e legível (formato HH:MM:SS ou MM:SS)
- Seleção de projeto e tarefa via dropdown
- Botões coloridos e intuitivos (verde=iniciar, amarelo=pausar, cinza=resetar, vermelho=parar)
- Desabilita seleção durante execução

## ⏲️ Timer/Pomodoro

### Funcionalidades
- ✅ Timer regressivo configurável
- ✅ Técnica Pomodoro (25/5/15 por padrão)
- ✅ 3 modos: Trabalho, Pausa Curta, Pausa Longa
- ✅ Contador de pomodoros completados
- ✅ Notificação do sistema ao terminar
- ✅ Som de alerta personalizado
- ✅ Configurações persistentes
- ✅ Associação a projetos/tarefas (modo trabalho)
- ✅ Tempo visível na barra de menus

### Configurações
- Tempo de trabalho (1-60 minutos)
- Tempo de pausa curta (1-30 minutos)
- Tempo de pausa longa (1-60 minutos)
- Quantidade de pomodoros até pausa longa (1-10)

### Interface
- Toggle entre modos (cores diferentes: azul, verde, roxo)
- Display grande do tempo restante
- Painel de configurações expansível
- Contador visual de progresso

## 📊 Projetos

### Funcionalidades
- ✅ CRUD completo (Criar, Ler, Atualizar, Deletar)
- ✅ Cores personalizáveis (7 opções)
- ✅ Limite diário configurável (em minutos)
- ✅ Cálculo automático de tempo gasto hoje
- ✅ Barra de progresso visual
- ✅ Alertas coloridos:
  - Verde: < 80% do limite
  - Amarelo: 80-100% do limite
  - Vermelho: > 100% do limite

### Interface
- Cards visuais com cor do projeto
- Indicador de progresso diário
- Formulário inline para criar/editar
- Confirmação antes de deletar
- Lista ordenada por data de criação

## ✅ Tarefas

### Funcionalidades
- ✅ CRUD completo
- ✅ Associação opcional a projetos
- ✅ Status: A Fazer, Em Progresso, Concluído
- ✅ Toggle rápido de conclusão (checkbox)
- ✅ Badges coloridos de status

### Interface
- Lista clara com checkbox visual
- Cor do projeto associado
- Linha através do texto quando concluída
- Filtros automáticos
- Formulário inline para criar/editar

## 📈 Estatísticas

### Funcionalidades
- ✅ Histórico das últimas 10 sessões
- ✅ Detalhes: projeto, tarefa, tipo, duração, data
- ✅ Resumo geral:
  - Total de projetos
  - Total de tarefas
  - Total de sessões
  - Tempo total registrado

### Interface
- Cards organizados por sessão
- Informações hierárquicas (projeto → tarefa)
- Tempo destacado em azul
- Resumo visual com números grandes
- Cores diferentes para cada métrica

## 🖥️ System Tray (Barra de Menus)

### Funcionalidades
- ✅ Ícone sempre visível na barra do Mac
- ✅ Mostra tempo atual (formato MM:SS)
- ✅ Atualização em tempo real
- ✅ Click para mostrar/esconder janela
- ✅ Menu de contexto:
  - Mostrar janela
  - Sair do app

### Comportamento
- Ícone permanente (não some quando app está oculto)
- Integração nativa do macOS
- Tempo limpa ao parar timer/cronômetro

## 🪟 Controles da Janela

### Funcionalidades
- ✅ Always on Top (pin/unpin)
- ✅ Redimensionamento rápido:
  - Tela cheia
  - Meia largura
  - 1/4 da tela
  - Flutuante (600x700)
- ✅ Preferência salva no localStorage
- ✅ Feedback visual do modo ativo

### Interface
- Botões compactos com ícones
- Cores indicam modo ativo (azul)
- Labels descritivos
- Separador visual entre grupos

## 💾 Banco de Dados

### Estrutura SQLite
- ✅ Criação automática na primeira execução
- ✅ Migrations versionadas
- ✅ 4 tabelas principais:
  - `projects`: Projetos com cores e limites
  - `tasks`: Tarefas associadas a projetos
  - `time_sessions`: Histórico de todas as sessões
  - `settings`: Configurações do usuário

### Operações
- ✅ Transações atômicas
- ✅ Foreign keys com CASCADE
- ✅ Índices para performance
- ✅ Backup automático via sistema

## 🎨 Interface Visual

### Design
- ✅ Gradiente moderno (azul → índigo)
- ✅ Cards com sombras suaves
- ✅ Transições animadas
- ✅ Ícones lucide-react
- ✅ Tailwind CSS para estilização
- ✅ Cores semânticas (verde=sucesso, vermelho=erro, etc)

### Responsividade
- ✅ Adaptável a diferentes tamanhos
- ✅ Labels ocultam em telas pequenas
- ✅ Grid responsivo para estatísticas
- ✅ Mobile-friendly (embora seja desktop app)

## 🔔 Notificações

### Sistema
- ✅ Notificações nativas do SO
- ✅ Sons de alerta integrados
- ✅ Toast notifications no app (Sonner)
- ✅ Feedback em todas as ações

### Tipos
- Sucesso (verde)
- Erro (vermelho)
- Info (azul)
- Aviso (amarelo)

## 🛠️ Tecnologias

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (ícones)
- Sonner (toasts)

### Backend
- Tauri 2
- Rust
- SQLite (via tauri-plugin-sql)
- Rodio (áudio)

### Plugins
- tauri-plugin-notification
- tauri-plugin-sql
- tauri-plugin-opener

## 🚀 Performance

- ✅ Startup rápido (< 2s)
- ✅ Bundle pequeno (~10-15MB)
- ✅ Uso mínimo de memória
- ✅ Atualizações em tempo real
- ✅ Sem lag na interface
- ✅ Banco SQLite otimizado

## 🔒 Segurança

- ✅ Dados armazenados localmente
- ✅ Sem conexões de rede
- ✅ Sem telemetria
- ✅ Código fonte aberto
- ✅ Permissões mínimas

## 📱 Plataformas Suportadas

- ✅ macOS (Intel e Apple Silicon)
- ✅ Windows (64-bit)
- ✅ Linux (deb, AppImage)

## 🎯 Casos de Uso

1. **Freelancers**: Rastreie tempo por projeto/cliente
2. **Estudantes**: Use Pomodoro para sessões de estudo
3. **Desenvolvedores**: Monitore tempo em diferentes features
4. **Produtividade**: Defina limites diários e respeite-os
5. **Time Tracking**: Gere relatórios de tempo gasto

## 🔮 Possíveis Melhorias Futuras

- [ ] Relatórios detalhados (PDF/CSV)
- [ ] Gráficos de tempo por projeto
- [ ] Integração com calendários
- [ ] Sincronização entre dispositivos
- [ ] Metas semanais/mensais
- [ ] Atalhos de teclado globais
- [ ] Modo escuro/claro
- [ ] Exportar/importar dados
- [ ] Tags para categorização adicional
- [ ] API para integrações

---

**Versão**: 0.1.0  
**Autor**: Felipe Santos  
**Licença**: MIT

