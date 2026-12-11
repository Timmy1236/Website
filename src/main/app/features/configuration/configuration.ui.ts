import m from "mithril";
import type { Settings } from "../../shared/services/settings.ts";
import { resetSettings, saveSettings, getSettings, DEFAULT_SETTINGS } from "../../shared/services/settings.ts";
import { getTranslation } from "../../shared/services/i18n-translate.ts";
import { setCurrentPath } from "../../shared/services/dynamic-meta.ts";

export const draft: Settings = { ...DEFAULT_SETTINGS };

export function refreshDraftFromStorage() {
  Object.assign(draft, getSettings());
}

export async function confirmSettings(): Promise<void> {
  await saveSettings(draft);

  setCurrentPath(m.route, "settings"); // NOTE: Refrescamos el path en caso que el usuario cambie de idioma.
}

export async function restartSettings(): Promise<void> {
  if (confirm(getTranslation("toast.pages.configuration.reset"))) {
    await resetSettings();
    refreshDraftFromStorage();

    setCurrentPath(m.route, "settings"); // NOTE: Refrescamos el path en caso que el usuario cambie de idioma.
  }
}
