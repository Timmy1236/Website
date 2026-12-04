import { getSettings } from "../../shared/services/settings.ts";
import type { Latest } from "./home.page.ts";

let latestPromise: Promise<Latest> | null = null;
let latestLanguage: string | null = null;

export function getLatest(): Promise<Latest> {
  const { language } = getSettings();

  if (!latestPromise || latestLanguage !== language) {
    latestLanguage = language;

    const request = fetch(`/library/latest/${language}.json`).then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }).catch((error) => {
      if (latestPromise === request) {
        latestPromise = null;
        latestLanguage = null;
      }

      throw error;
    });

    latestPromise = request;
  }
  return latestPromise;
}
