import { getTranslation } from "../services/i18n-translate.ts";

const tooltip = document.createElement("div");
tooltip.id = "tooltip";
document.body.appendChild(tooltip);

let activeElement: Element | null;
let pointerPosition: { x: number, y: number } | null = null;

export function initTooltip() {
  document.addEventListener("mouseover", (event) => {
    if (!(event.target instanceof Element)) return;

    const el = event.target.closest<HTMLElement>("[data-tooltip]");
    if (!(el instanceof HTMLElement)) return;
    // mouseover también ocurre al pasar entre hijos del mismo control; no reiniciamos el tooltip.
    if (event.relatedTarget instanceof Node && el.contains(event.relatedTarget)) return;

    pointerPosition = { x: event.clientX, y: event.clientY };
    _showTooltip(el);
  });

  document.addEventListener("mouseout", (event) => {
    if (!(event.target instanceof Element) || !activeElement) return;

    const leaving = event.target.closest("[data-tooltip]");
    if (leaving === activeElement && !(event.relatedTarget instanceof Node && activeElement.contains(event.relatedTarget))) _hideTooltip();
  });

  document.addEventListener("mousemove", (event) => {
    if (!activeElement || !pointerPosition) return;

    pointerPosition = { x: event.clientX, y: event.clientY };
    _positionTooltip();
  });
}

// Centraliza texto y estado visual para compartir el mismo comportamiento entre mouse y teclado.
function _showTooltip(element: HTMLElement): void {
  activeElement = element;
  const text = element.dataset.tooltip ?? ""; // NOTE: No creo que esto sea buena idea. Ya veo que se me escapara uno y no me daré cuenta.
  tooltip.textContent = getTranslation(text);
  tooltip.classList.add("visible");

  _positionTooltip();
}

function _hideTooltip(): void {
  activeElement = null;
  pointerPosition = null;
  tooltip.classList.remove("visible");
}

function _positionTooltip(): void {
  // En caso que el elemento que tenia el tooltip deja de existir, escondemos el tooltip.
  if (!activeElement?.isConnected) {
    _hideTooltip();
    return;
  }

  const offset = 13;
  const anchor = activeElement.getBoundingClientRect(); // En caso que el pointerPosition sea null, usaremos la misma posición del elemento.
  const xBase = pointerPosition?.x ?? anchor.left + anchor.width / 2;
  const yBase = pointerPosition?.y ?? anchor.bottom;
  const rect = tooltip.getBoundingClientRect();

  let x = xBase + offset;
  let y = yBase + offset;

  if (x + rect.width > window.innerWidth) x = xBase - rect.width - offset;
  if (y + rect.height > window.innerHeight) y = yBase - rect.height - offset;

  tooltip.style.left = `${Math.max(0, x)}px`;
  tooltip.style.top = `${Math.max(0, y)}px`;
}
