import m from "mithril";
import { getSettings } from "./settings";
import { PAGES } from "../data/pages";
import { getTranslation } from "./i18n-translate";

function changePageIcon(newIconUrl: string) {
  const favicon = document.getElementById("favicon") as HTMLLinkElement;

  if (favicon) {
    favicon.href = newIconUrl;
  }
}

export function setCurrentPath(path: m.Route) {
  const current = path.get();
  const { language } = getSettings();
  const page = PAGES.find(u => u.path === current);
  const title = page ? getTranslation(`path.${page.path.slice(1)}`) : "Website";

  document.title = `${title} - Timmy`;
  document.documentElement.lang = language;
  changePageIcon(`/assets/main/images/icons/utils/${page?.icon}.webp`);
}
