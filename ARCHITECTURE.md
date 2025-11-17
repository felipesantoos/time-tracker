# Time Tracker - Desktop-Grade Architecture

## ✅ Implementado

### Phase 1: Context Providers
- **SettingsContext**: Theme, timeFormat, pomodoro settings, notifications, alwaysOnTop, etc.
- **ProjectsContext**: Projects CRUD, today's time tracking por projeto
- **TimeEntriesContext**: Time entries list, filtering, total calculations
- **TimerContext**: Timer state (idle/running/paused), stopwatch/pomodoro, description, project
- **UIStateContext**: Active view, modals state, onboarding, sidebar collapse

### Phase 2-3: Layout & Header
- **MainLayout**: Header + Content + Footer structure
- **AppHeader**: 
  - AppTitle + StatusIndicator (animated pulse quando running)
  - ProjectSelector (dropdown com busca)
  - ViewSwitch (Today/Week/Projects tabs)
  - AlwaysOnTopToggle + SettingsButton
  - WindowControls (minimize/maximize/close)

### Phase 4: Hero Timer Panel
- **DescriptionInput**: Large input com project selector inline
- **TimerDisplay**: 7xl time display com session info
- **TimerControls**: Huge play/pause buttons com stop secondary button
- **ProjectLimitProgress**: Progress bar com daily limit warnings

### Phase 5: Time Entries Panel
- **EntriesHeader**: Title simples
- **EntriesToolbar**: Search input + filter dropdown (all/today/week)
- **EntriesList**: Reusa TimeEntry/TimeEntryGroup existentes
  - Grouping by day → project+description
  - Expand/collapse para ver entries individuais
  - Inline editing (description + start/end time)
  - Continue button (pre-popula timer e auto-start)

### Phase 6: Footer
- **TodayTotalIndicator**: Total time tracked today
- **ProjectLimitIndicator**: Current project progress (colorido)
- **PomodoroCycleIndicator**: Pomodoro remaining time
- **LimitWarningBadge**: Red badge quando limite atingido

### Phase 7: Daily Limits UX
- **useDailyLimits hook**: Monitora progresso a cada 10s
- **LimitWarning component**: Floating alert (top-right) com opções pause/continue
- Warnings automáticos em 80% e 100%
- Toast notifications integradas

### Phase 8: Notifications System
- **useNotifications hook**: Detecta fim de sessões Pomodoro
- **notifications.ts utils**: 
  - checkNotificationPermission()
  - notifyWorkSessionEnd()
  - notifyBreakEnd()
  - notifyPomodoroComplete()
  - notifyDailyLimitReached()
- Integrado com settings (enabled, playSound, volume)

### Phase 9-10: Modals
- **ProjectsModal**: Fullscreen modal com ProjectList wrapper
- **SettingsModal**: Sidebar tabs (General, Timer, Appearance, Data)
  - General: startAtLogin, defaultView, defaultMode, alwaysOnTop, **ShortcutsHelp**
  - Timer: Pomodoro durations, auto-start, notifications settings
  - Appearance: Theme selector (light/dark/system), time format, compact mode
  - Data: Export CSV/JSON, database location

### Phase 13: Keyboard Shortcuts
- **useKeyboardShortcuts hook**: Global shortcuts
  - `Space`: Start/Pause/Resume timer
  - `Cmd/Ctrl + .`: Stop timer
  - `Cmd/Ctrl + ,`: Open settings
  - `Cmd/Ctrl + P`: Manage projects
  - `Esc`: Close modals
- **ShortcutsHelp component**: Pretty kbd display in settings

### Phase 14: Visual Polish
- **Animations** (via Tailwind):
  - `animate-fade-in`: Modal backgrounds
  - `animate-scale-in`: Modal content
  - `animate-slide-in-right`: Limit warnings
  - `animate-pulse-subtle`: Status indicators
  - Custom keyframes no tailwind.config.js

### Phase 11: Menu Bar (Mac) ✨
- **useTrayMenu hook**: Updates tray menu dynamically
- **Enhanced tray.rs**: Menu items:
  - ▶ Start/Pause Timer (with elapsed time)
  - Today's total time
  - Recent entries (last 3)
  - Open window / Quit
- **Event listeners**: Tray actions emit events to frontend
- **Auto-update**: Menu refreshes every second when timer running

### Phase 12: Onboarding Flow ✨
- **OnboardingModal component**: 4-step wizard
  - Step 1: Welcome with feature overview
  - Step 2: Create first project (optional)
  - Step 3: Pomodoro technique explanation
  - Step 4: Keyboard shortcuts guide
- **Progress bar**: Visual feedback of completion
- **LocalStorage**: Marks onboarding as completed
- **Auto-trigger**: Opens on first launch

### Phase 15: Drag-to-Adjust Duration ✨
- **useDragToAdjust hook**: Custom hook for drag handlers
  - Vertical drag (up = increase time, down = decrease)
  - 2 pixels per minute sensitivity
  - Live preview during drag
- **Visual handles**: Left (start time) and right (end time)
  - Hidden by default, shown on hover
  - Purple highlight when dragging
  - Grip icon for affordance
- **Auto-save**: Updates database when drag ends
- **Validation**: Prevents invalid time ranges

## Arquitetura

```
src/
├── contexts/           # Global state management
│   ├── SettingsContext.tsx
│   ├── ProjectsContext.tsx
│   ├── TimeEntriesContext.tsx
│   ├── TimerContext.tsx
│   ├── UIStateContext.tsx
│   └── AppProviders.tsx
├── layouts/
│   └── MainLayout.tsx
├── components/
│   ├── layout/         # Header, Footer, ContentArea
│   ├── header/         # AppTitle, StatusIndicator, ProjectSelector, etc.
│   ├── footer/         # TodayTotal, ProjectLimit, Pomodoro, LimitWarning badge
│   ├── timer/          # TimerPanel, DescriptionInput, TimerDisplay, TimerControls
│   ├── entries/        # TimeEntriesPanel, EntriesHeader, EntriesToolbar, EntriesList
│   ├── modals/         # ProjectsModal, SettingsModal
│   ├── settings/       # SettingsTabs, GeneralPanel, TimerPanel, AppearancePanel, DataPanel
│   ├── limits/         # LimitWarning (floating component)
│   ├── TimeEntry.tsx   # Individual entry (reusado)
│   ├── TimeEntryGroup.tsx  # Grouped entries (reusado)
│   └── ShortcutsHelp.tsx
├── hooks/
│   ├── useDailyLimits.ts
│   ├── useNotifications.ts
│   ├── useKeyboardShortcuts.ts
│   ├── useTrayMenu.ts
│   └── useDragToAdjust.ts
├── utils/
│   └── notifications.ts
└── lib/
    ├── db.ts           # Tauri SQL operations
    └── utils.ts        # formatTime, etc.
```

## Tecnologias

- **Tauri 2**: Desktop app framework (Rust + WebView)
- **React 18**: UI framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling com custom animations
- **Sonner**: Toast notifications
- **Lucide React**: Icon library
- **Tauri Plugins**: sql, notification, tray

## Como Rodar

```bash
# Install dependencies
npm install

# Dev mode
npm run tauri:dev

# Build
npm run tauri:build
```

## Features Principais

✅ Timer stopwatch com project + description
✅ Pomodoro com configuração (work/short/long breaks)
✅ Time entries agrupados por dia e projeto/descrição
✅ Inline editing de entries (description, start, end time)
✅ Daily limits com progress bar e warnings
✅ Notificações nativas quando sessão termina
✅ Keyboard shortcuts globais
✅ Always-on-top window toggle
✅ Export de dados (CSV/JSON)
✅ Theme switcher (light/dark/system)
✅ Configurações persistentes (localStorage)
✅ Continue button (retoma entrada anterior)
✅ System tray com tempo no menu bar (Mac)

## Database Schema

```sql
CREATE TABLE projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    color TEXT,
    daily_limit_minutes INTEGER,
    created_at INTEGER NOT NULL
);

CREATE TABLE time_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER,
    description TEXT,
    session_type TEXT NOT NULL,  -- 'stopwatch', 'work', 'short_break', 'long_break'
    started_at INTEGER NOT NULL,
    ended_at INTEGER,
    duration_seconds INTEGER,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL
);

CREATE TABLE settings (
    key TEXT PRIMARY KEY,
    value TEXT
);
```

## Notas de Implementação

- **Contexts separados**: Evita re-renders desnecessários
- **Custom hooks**: useDailyLimits, useNotifications, useKeyboardShortcuts encapsulam lógica complexa
- **Componentes pequenos**: Header/Footer divididos em sub-componentes reutilizáveis
- **Animations suaves**: Tailwind custom animations para modals, warnings
- **Type-safe**: TypeScript em todos os arquivos
- **Performance**: React.memo em componentes pesados, useCallback/useMemo onde necessário

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Space` | Start/Pause/Resume timer |
| `Cmd/Ctrl + .` | Stop timer |
| `Cmd/Ctrl + ,` | Open settings |
| `Cmd/Ctrl + P` | Manage projects |
| `Esc` | Close modal |

## Color Palette (Toggl-inspired)

- Purple: `#5B21B6` (primary actions)
- Red: `#E01E5A` (alerts, errors)
- Dark: `#1F2937` (text)
- BG: `#F9FAFB` (background)
- Green: `#10b981` (success, running state)
- Amber: `#f59e0b` (warnings, paused state)

## ✅ Todas as Phases Completas!

O app agora está 100% implementado com todas as features planejadas:
- ✅ Context-based architecture
- ✅ Desktop-grade UI/UX
- ✅ Daily limits with warnings
- ✅ Native notifications
- ✅ Keyboard shortcuts
- ✅ Visual polish & animations
- ✅ Enhanced tray menu (Mac)
- ✅ Onboarding wizard
- ✅ Drag-to-adjust time entries

### Possíveis Extensões Futuras

1. **Week View**: Visualização de calendário semanal
2. **Projects View**: Time breakdown e charts por projeto
3. **Data Import**: Importar de CSV/JSON (complemento ao export)
4. **Duplicate Entry**: Botão para duplicar time entry
5. **Bulk Operations**: Select multiple entries para edit/delete
6. **Reports**: Gráficos e analytics detalhados
7. **Tags System**: Tags adicionais além de projetos
8. **Break Reminders**: Notificações para pausas regulares

