import m from "mithril";
import { handleAudioPause } from "../services/background-music";
import { PAGES } from "../data/pages";

export function initShortcuts() {
  window.addEventListener("keyup", (event) => {
    // No molestar si el CONTROL/ALT/META keys son pulsadas.
    if (event.ctrlKey || event.altKey || event.metaKey) return;

    // No activar mientras se interactúa con un control editable.
    const target = event.target;
    if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable='true'], [role='textbox']")) return;

    // Shortcuts
    switch (event.key) {
      case "m":
        handleAudioPause();
        break;

      default:
        break;
    }

    // Cambiar de pagina si unas de las teclas pulsadas se encuentra como shorcut en PAGES.
    const route = PAGES.find(p => p.shortcut === event.key);
    if (route) m.route.set(route.path);
  });
}
