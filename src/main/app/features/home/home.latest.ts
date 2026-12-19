import { getSettings } from "../../shared/services/settings.ts";
import type { Latest } from "./home.page.ts";

export async function getLatest(): Promise<Latest> {
  const response = await fetch(`/library/latest/${getSettings().language}.json`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  return response.json();
}
