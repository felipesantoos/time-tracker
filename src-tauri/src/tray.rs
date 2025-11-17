use tauri::{
    menu::{Menu, MenuItem, PredefinedMenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    Manager, Runtime, Emitter,
};

pub fn setup_tray<R: Runtime>(app: &mut tauri::App<R>) -> Result<(), Box<dyn std::error::Error>> {
    // Main actions
    let start_stop_item = MenuItem::with_id(app, "start_stop_timer", "▶ Start Timer", true, None::<&str>)?;
    let today_total_item = MenuItem::with_id(app, "today_total", "Today: 0h 0m", false, None::<&str>)?;
    
    let separator1 = PredefinedMenuItem::separator(app)?;
    
    // Recent entries (placeholders)
    let recent_header = MenuItem::with_id(app, "recent_header", "Recent Entries", false, None::<&str>)?;
    let recent_1 = MenuItem::with_id(app, "recent_1", "No entries yet", false, None::<&str>)?;
    
    let separator2 = PredefinedMenuItem::separator(app)?;
    
    // Window actions
    let show_item = MenuItem::with_id(app, "show", "Open Window", true, None::<&str>)?;
    let quit_item = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;
    
    let menu = Menu::with_items(
        app,
        &[
            &start_stop_item,
            &today_total_item,
            &separator1,
            &recent_header,
            &recent_1,
            &separator2,
            &show_item,
            &quit_item,
        ],
    )?;

    let _tray = TrayIconBuilder::new()
        .menu(&menu)
        .on_menu_event(|app, event| match event.id.as_ref() {
            "quit" => {
                app.exit(0);
            }
            "show" => {
                if let Some(window) = app.get_webview_window("main") {
                    let _ = window.show();
                    let _ = window.set_focus();
                }
            }
            "start_stop_timer" => {
                // Emit event to frontend to handle timer start/stop
                let _ = app.emit("tray-start-stop-timer", ());
            }
            id if id.starts_with("recent_") && id != "recent_header" => {
                // Continue with recent entry
                let _ = app.emit("tray-continue-entry", id.to_string());
            }
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event
            {
                let app = tray.app_handle();
                if let Some(window) = app.get_webview_window("main") {
                    if window.is_visible().unwrap_or(false) {
                        let _ = window.hide();
                    } else {
                        let _ = window.show();
                        let _ = window.set_focus();
                    }
                }
            }
        })
        .build(app)?;

    Ok(())
}

