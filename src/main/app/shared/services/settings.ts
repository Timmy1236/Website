import { initializeWebGLBackground, type WebGLBackground } from "../components/background-shader";
import { cLog } from "../utils/clog";
import { disableAutoplay, enableAutoplay, setMusicVolume } from "./background-music";
import { loadTranslations } from "./i18n-translate";
import { disableSoundEffects, enableSoundEffects } from "./sound-effects";

// NOTE: Esto subelo cuando haces un cambio super importante y necesitas que los usuarios antiguos de la pagina se vean forzado reiniciar los settings, creo que no es lo mejor que se me ocurrió???? Pero estoy cansado para esto.
const SETTINGS_VERSION = "3";

// NOTE: Las ID de los div's. Los que tienen 'CSS' significa que la ID es importante porque un style es dado por su ID.
const STATIC_EFFECT_ID = "static-effect-div"; // CSS
const VIGNETTE_EFFECT_ID = "vignette-effect-div"; // CSS
const CSS_BACKGROUND_ID = "background-theme";
const WEBGL_BACKGROUND_ID = "background-canvas";

export interface Settings {
  staticEffect: boolean
  vignetteEffect: boolean
  backgroundMusic: boolean
  musicVolume: number
  soundsEffects: boolean
  theme: string
  language: string
  background: string
  sidebarPosition: string
}

export const DEFAULT_SETTINGS: Settings = {
  staticEffect: true,
  vignetteEffect: true,
  backgroundMusic: false,
  musicVolume: 25,
  soundsEffects: false,
  theme: "simple-purple",
  language: "en",
  background: "webgl",
  sidebarPosition: "left"
};

let currentSettings: Settings = { ...DEFAULT_SETTINGS };
let activeBackground: "css" | "webgl" | "none" | null = null;
let webGLBackground: WebGLBackground | null = null;

const THEMES = ["simple-purple", "simple-green", "simple-dark", "omori-darkspace"];
const BACKGROUNDS = ["none", "css", "webgl"];

/** La inicialización, primero checkea si se encuentra en la ultima versión los settings, si no esta actualizado, aplica los defectos, sino. Carga sin problemas. */
export async function initSettings(): Promise<void> {
  if (!_checkVersion()) {
    _writeDefaultSettings();

    currentSettings = _loadSettingsStorage();
    await _applySettings();
  }
  else {
    currentSettings = _loadSettingsStorage();
    cLog("DEBUG", "Settings", JSON.stringify(currentSettings));

    await _applySettings();
  }
}

/** Aplica los ajustes... */
async function _applySettings(): Promise<void> {
  _applyTheme(currentSettings.theme);
  _createElement(STATIC_EFFECT_ID, currentSettings.staticEffect);
  _createElement(VIGNETTE_EFFECT_ID, currentSettings.vignetteEffect);
  _applyBackground(currentSettings.background);

  if (currentSettings.backgroundMusic) {
    enableAutoplay();
    setMusicVolume(currentSettings.musicVolume);
  }
  else {
    disableAutoplay();
  }

  if (currentSettings.soundsEffects) enableSoundEffects();
  else disableSoundEffects();

  await loadTranslations(currentSettings.language);
}

/** Modifica los atributos del documento y el style del CSS aplica los colores. También actualiza los colores del webGL. */
function _applyTheme(themeValue: string): void {
  const [theme, color] = themeValue.split("-");
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.setAttribute("data-color", color);

  webGLBackground?.updateThemeColors();
}

/** Crea un elemento en el documento, si enabled es falso, en vez de crearlo buscara si existe y lo removerá */
function _createElement(id: string, enabled: boolean): void {
  const existingElement = document.getElementById(id);
  if (!enabled) {
    existingElement?.remove();
    return;
  }

  if (existingElement) return;

  const element = document.createElement("div");
  element.id = id;
  document.body.appendChild(element);
}

/** Aplica el fondo... Como mierda documento eso */
function _applyBackground(setting: string): void {
  const background = setting === "css" || setting === "webgl" ? setting : "none";
  if (activeBackground === background) return;

  _removeBackground();
  if (background === "css") {
    const element = document.createElement("div");
    element.id = CSS_BACKGROUND_ID;
    document.body.appendChild(element);
  }
  else if (background === "webgl") {
    const canvas = document.createElement("canvas");
    canvas.id = WEBGL_BACKGROUND_ID;
    document.body.appendChild(canvas);

    try {
      webGLBackground = initializeWebGLBackground(canvas);
    }
    catch (error) {
      // En caso que al intentar de mostrar el fondo WebGL falle, como fallback se activara el CSS.
      cLog("ADVERTENCIA", "Settings", "WebGL 2 no está disponible. Se usará el fondo CSS.", error);
      canvas.remove();

      const fallback = document.createElement("div");
      fallback.id = CSS_BACKGROUND_ID;
      document.body.appendChild(fallback);

      activeBackground = "css";
      return;
    }
  }

  activeBackground = background;
}

/** Elimina los fondos: CSS y WebGL. */
function _removeBackground(): void {
  webGLBackground?.destroy();
  webGLBackground = null;
  document.getElementById(WEBGL_BACKGROUND_ID)?.remove();

  document.getElementById(CSS_BACKGROUND_ID)?.remove();

  activeBackground = null;
}

/** Carga los settings guardado y en caso que algo falte, lo llenara con los del default. */
function _loadSettingsStorage(): Settings {
  const raw = _readStorage("settings");
  if (!raw) return { ...DEFAULT_SETTINGS };

  try {
    const parsed: unknown = JSON.parse(raw);
    return _normalizeSettings(parsed);
  }
  catch (error) {
    cLog("ERROR", "Settings", "No se pudieron leer los settings guardados o hubo un fallo al intentar normalizarlos, se usarán los valores por defecto.", error);
    return { ...DEFAULT_SETTINGS };
  }
}

/** Checkea la version guardado en localStorage comparado con este mismo script. */
function _checkVersion(): boolean {
  const savedVersion = _readStorage("settingsVersion");
  const isSameVersion = savedVersion === SETTINGS_VERSION;

  cLog("DEBUG", "Settings", `Comparación de versión de settings. Local: v${savedVersion} | Deploy: v${SETTINGS_VERSION}`);
  return isSameVersion;
}

/** Remplaza los settings actuales por los del default y los vuelve a recargar. */
export async function resetSettings(): Promise<void> {
  _writeDefaultSettings();
  currentSettings = { ...DEFAULT_SETTINGS };

  await _applySettings();
}

function _writeDefaultSettings(): void {
  _writeStorage("settings", JSON.stringify(DEFAULT_SETTINGS));
  _writeStorage("settingsVersion", SETTINGS_VERSION);
}

/** Guarda la configuración en LocalStorage, pero primero los normaliza para no aceptar datos corruptos */
export async function saveSettings(newSettings: Settings): Promise<void> {
  // Se normaliza antes de guardar para que memoria y almacenamiento mantengan los mismos valores.
  currentSettings = _normalizeSettings(newSettings);
  _writeStorage("settings", JSON.stringify(currentSettings));

  await _applySettings();
}

/** 'Normaliza' los settings, verifica que cada settings tenga su dato con el type correcto, en caso que no, sera remplazado por el default. */
function _normalizeSettings(value: unknown): Settings {
  if (!value || typeof value !== "object" || Array.isArray(value)) return { ...DEFAULT_SETTINGS };
  const saved = value as Partial<Settings>;

  // NOTE: Tiene que hacer una mejor manera de hacer esto, si sigo expandiendo los settings, esto se volverá un walltext.
  return {
    staticEffect: typeof saved.staticEffect === "boolean" ? saved.staticEffect : DEFAULT_SETTINGS.staticEffect,
    vignetteEffect: typeof saved.vignetteEffect === "boolean" ? saved.vignetteEffect : DEFAULT_SETTINGS.vignetteEffect,
    backgroundMusic: typeof saved.backgroundMusic === "boolean" ? saved.backgroundMusic : DEFAULT_SETTINGS.backgroundMusic,
    musicVolume: typeof saved.musicVolume === "number" && Number.isFinite(saved.musicVolume) ? Math.max(0, Math.min(100, saved.musicVolume)) : DEFAULT_SETTINGS.musicVolume,
    soundsEffects: typeof saved.soundsEffects === "boolean" ? saved.soundsEffects : DEFAULT_SETTINGS.soundsEffects,
    theme: typeof saved.theme === "string" && THEMES.includes(saved.theme) ? saved.theme : DEFAULT_SETTINGS.theme,
    language: saved.language === "en" || saved.language === "es" ? saved.language : DEFAULT_SETTINGS.language,
    background: typeof saved.background === "string" && BACKGROUNDS.includes(saved.background) ? saved.background : DEFAULT_SETTINGS.background,
    sidebarPosition: saved.sidebarPosition === "right" ? "right" : "left"
  };
}

function _readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  }
  catch (error) {
    cLog("ADVERTENCIA", "Settings", `No se pudo leer '${key}' de localStorage.`, error);
    return null;
  }
}

function _writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  }
  catch (error) {
    cLog("ADVERTENCIA", "Settings", `No se pudo guardar '${key}' en localStorage.`, error);
  }
}

export function getSettings(): Settings {
  return { ...currentSettings };
}

export function setBackgroundPause(enabled: boolean): void {
  if (enabled) {
    webGLBackground?.pause();
  }
  else {
    webGLBackground?.resume();
  }
}
