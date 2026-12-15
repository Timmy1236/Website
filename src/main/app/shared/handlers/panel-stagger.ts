const reducedMotions = window.matchMedia("(prefers-reduced-motion: reduce)");

export function applyPanelStagger(): void {
  if (reducedMotions.matches) return;

  const panels = document.querySelectorAll<HTMLElement>(".content .panel-frame");

  panels.forEach((panel, index) => {
    panel.style.setProperty("--panel-index", String(index));
  });
}
