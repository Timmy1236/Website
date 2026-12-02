import { setMusicPause } from "./background-music";
import { setBackgroundPause } from "./settings";
import { setSoundsPause } from "./sound-effects";

export function initBrowserEvents() {
  window.addEventListener("blur", _handleFocus);
  window.addEventListener("focus", _handleFocus);
}

function _handleFocus() {
  if (document.hasFocus()) {
    setBackgroundPause(false);
    setMusicPause(false);
    setSoundsPause(false);
  }
  else {
    setBackgroundPause(true);
    setMusicPause(true);
    setSoundsPause(true);
  }
}
