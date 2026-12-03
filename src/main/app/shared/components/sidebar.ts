import m from "mithril";
import { getSettings } from "../services/settings";
import { getTranslation } from "../services/i18n-translate";

let isTransitioning = false;
let currentPath: string;

function navBtn(label: string, path: string, img: string | null) {
  const isActive = (currentPath ? currentPath : m.route.get()) === path;
  const attrs: m.Attributes = { "data-sound-release": "buttonRelease", "data-sound-click": "buttonClick", "data-sound-hover": "buttonHover", onclick: () => _navigate(path), class: isActive ? "active" : "" };

  return m("button.button.button-sidebar", attrs, [
    m("img", { src: img ? `/assets/main/images/icons/utils/${img}.png` : "/assets/main/images/icons/utils/no-icon.png", alt: "", width: "16px", height: "16px" }),
    m("span", getTranslation(label))
  ]);
}

function extNavBtn(label: string, path: string, img: string | null) {
  const attrs: m.Attributes = { "data-sound-release": "buttonRelease", "data-sound-click": "buttonClick", "data-sound-hover": "buttonHover", href: path };

  return m("a.button.button-sidebar", attrs, [
    m("img", { src: img ? `/assets/main/images/icons/utils/${img}.png` : "/assets/main/images/icons/utils/no-icon.png", alt: "", width: "16px", height: "16px" }),
    m("span", getTranslation(label))
  ]);
}

function _navigate(path: string) {
  if (path === m.route.get()) return;
  if (isTransitioning) return;
  currentPath = path;

  const mainColumn = document.querySelector(".content-column");
  if (!mainColumn) return;

  isTransitioning = true;

  mainColumn.classList.add("exit");
  setTimeout(() => {
    m.route.set(path);
    currentPath = "";

    requestAnimationFrame(() => {
      mainColumn.classList.remove("exit");
      isTransitioning = false;
    });
  }, 350);
}

function _libraryButtons() {
  const { language } = getSettings();

  return [
    extNavBtn("sidebar.library.buttons.blog", `/library/${language}/blog/index.html`, "doc-text"),
    extNavBtn("sidebar.library.buttons.changelog", `/library/${language}/changelog/index.html`, "doc-changelog")
  ];
}

export default {
  view: () =>
    m("nav.sidebar", [
      // Main
      m(".panel-frame", [
        m(".panel.nav-content", [
          m(".panel-header", [
            m("h1", getTranslation("sidebar.navigation.title"))
          ]),
          m(".panel-content", [
            m(".sidebar-buttons-container", [
              navBtn("sidebar.navigation.buttons.home", "/home", "home"),
              navBtn("sidebar.navigation.buttons.projects", "/projects", "proyect"),
              navBtn("sidebar.navigation.buttons.webmaster", "/webmaster", "user"),
              navBtn("sidebar.navigation.buttons.contact", "/contact", "contact"),
              navBtn("sidebar.navigation.buttons.links", "/links", "link"),
              navBtn("sidebar.navigation.buttons.achievements", "/achievements", "achievement"),
              navBtn("sidebar.navigation.buttons.configuration", "/configuration", "settings")
            ])
          ])
        ])
      ]),

      // 'Library'
      m(".panel-frame", [
        m(".panel.nav-content", [
          m(".panel-header", [
            m("h1", getTranslation("sidebar.library.title"))
          ]),
          m(".panel-content", [
            m(".sidebar-buttons-container", [
              ..._libraryButtons()
            ])
          ])
        ])
      ])
    ])
};
