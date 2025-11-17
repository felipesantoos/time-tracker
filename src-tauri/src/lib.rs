mod tray;

use std::sync::Mutex;
use tauri::State;

#[derive(Default)]
struct AppState {
    tray_time: Mutex<String>,
}

#[tauri::command]
async fn update_tray_time(state: State<'_, AppState>, time: String) -> Result<(), String> {
    let mut tray_time = state.tray_time.lock().unwrap();
    *tray_time = time;
    Ok(())
}

#[tauri::command]
async fn update_tray_menu(
    timer_text: String,
    today_text: String,
    recent_entries: Vec<String>,
) -> Result<(), String> {
    // This is a placeholder - in a full implementation, we'd update the actual tray menu items
    // For now, we just log the updates
    println!("Tray update: {} | {} | {:?}", timer_text, today_text, recent_entries);
    Ok(())
}

#[tauri::command]
async fn play_alert_sound() -> Result<(), String> {
    // Simple beep sound using rodio
    std::thread::spawn(|| {
        use rodio::{source::SineWave, OutputStream, Sink, Source};
        
        if let Ok((_stream, stream_handle)) = OutputStream::try_default() {
            if let Ok(sink) = Sink::try_new(&stream_handle) {
                let source = SineWave::new(800.0)
                    .take_duration(std::time::Duration::from_millis(200))
                    .amplify(0.3);
                sink.append(source);
                sink.sleep_until_end();
            }
        }
    });
    
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .plugin(
            tauri_plugin_sql::Builder::new()
                .add_migrations(
                    "sqlite:timetracker.db",
                    vec![tauri_plugin_sql::Migration {
                        version: 1,
                        description: "create_initial_tables",
                        sql: include_str!("../migrations/001_init.sql"),
                        kind: tauri_plugin_sql::MigrationKind::Up,
                    }],
                )
                .build(),
        )
        .setup(|app| {
            // Setup system tray
            tray::setup_tray(app)?;
            
            Ok(())
        })
        .manage(AppState::default())
        .invoke_handler(tauri::generate_handler![
            update_tray_time,
            update_tray_menu,
            play_alert_sound,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
