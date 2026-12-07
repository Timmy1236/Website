import m from "mithril";
import { cLog } from "../utils/clog";

type Language = "en" | "es";
type TranslationTree = Record<string, unknown>;
// Cada diccionario se importa al primer uso para no incluir ambos idiomas en el arranque.
const translations: Partial<Record<Language, TranslationTree>> = {};

let currentLanguage: Language = "en";

/** Cambia el 'currentLanguage' y fuerza a Mithril hacer un redraw.  */
export async function loadTranslations(language: string): Promise<void> {
  // NOTE: Esto no debería de pasar nunca, peeeero por las dudas que se me pase y me olvido.
  if (language !== "en" && language !== "es") {
    cLog("ADVERTENCIA", "i18n", `Idioma no soportado: ${language}. Se usará 'en' por default.`);
    language = "en";
  }

  const selectedLanguage = language as Language;
  if (!translations[selectedLanguage]) {
    // El JSON se convierte en un fragmento separado por esbuild y se reutiliza después de cargarlo.
    const module = selectedLanguage === "es"
      ? await import("../../../../../public/assets/main/translation/es.json")
      : await import("../../../../../public/assets/main/translation/en.json");
    translations[selectedLanguage] = module.default as TranslationTree;
  }

  currentLanguage = selectedLanguage;
  m.redraw();
}

export function getTranslation(key: string): string {
  // NOTE: Esto a lo mejor no es buena idea hacerlo honestamente, es como un hack super estúpido para pasar texto que no necesita traducción, no tengo ganas de arreglar esto
  // TODO: No dejar esto. Arreglarlo mas tarde.
  if (!key.includes(".")) {
    cLog("ADVERTENCIA", "i18n", "El key dado para traducir no corresponde el formato normal: X.X, se volverá la key intacta.");
    return key;
  }

  let translation: unknown = translations[currentLanguage];
  for (const part of key.split(".")) {
    if (typeof translation !== "object" || translation === null) {
      translation = undefined;
      break;
    }
    translation = (translation as Record<string, unknown>)[part];
  }

  if (typeof translation === "string") return translation;

  cLog("ERROR", "i18n", `Key: ${key} no encontrada.`);
  return "⚠️ Key no encontrada";
}
