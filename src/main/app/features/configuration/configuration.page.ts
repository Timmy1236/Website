import m from "mithril";
import { confirmSettings, restartSettings, draft, refreshDraftFromStorage } from "./configuration.ui.ts";
import { getTranslation } from "../../shared/services/i18n-translate.ts";
import { TabPanel } from "../../shared/components/panels.ts";
import { isUnlocked } from "../../shared/services/achievements.ts";
import { setCurrentPath } from "../../shared/services/dynamic-meta.ts";

type CheckKey = "staticEffect" | "vignetteEffect" | "backgroundMusic" | "soundsEffects";
type RadioKey = "theme" | "background" | "sidebarPosition";
interface RadioOption { value: string, image: string, label: string, unlocked?: () => boolean }

const themes = [
  {
    value: "simple-purple",
    image: "/assets/main/images/pages/configuration/purple.webp",
    label: "main.settings.sub-windows.visual.content.themes.options.purple"
  },
  {
    value: "simple-green",
    image: "/assets/main/images/pages/configuration/green.webp",
    label: "main.settings.sub-windows.visual.content.themes.options.green"
  },
  {
    value: "simple-dark",
    image: "/assets/main/images/pages/configuration/dark.webp",
    label: "main.settings.sub-windows.visual.content.themes.options.dark"
  },
  {
    value: "omori-darkspace",
    image: "/assets/main/images/pages/configuration/omori.webp",
    label: "main.settings.sub-windows.visual.content.themes.options.darkspace",
    unlocked: () => isUnlocked("oyasumi")
  }
];

const background = [
  {
    value: "none",
    image: "/assets/main/images/pages/configuration/empty.webp",
    label: "main.settings.sub-windows.visual.content.background.options.empty"
  },
  {
    value: "css",
    image: "/assets/main/images/pages/configuration/checkboard.webp",
    label: "main.settings.sub-windows.visual.content.background.options.checkboard"
  },
  {
    value: "webgl",
    image: "/assets/main/images/pages/configuration/liquify.webp",
    label: "main.settings.sub-windows.visual.content.background.options.liquify"
  }
];

const sidebar = [
  {
    value: "left",
    image: "/assets/main/images/pages/configuration/purple.webp",
    label: "main.settings.sub-windows.visual.content.sidebar.options.left"
  },
  {
    value: "right",
    image: "/assets/main/images/pages/configuration/right.webp",
    label: "main.settings.sub-windows.visual.content.sidebar.options.right"
  }
];

function checkbox(key: CheckKey, labelKey: string, id: string = key) {
  return m(".option", [
    m("input", { type: "checkbox", id, checked: draft[key], onchange: (e: Event) => { draft[key] = (e.target as HTMLInputElement).checked; } }),
    m("label", { for: id }, getTranslation(labelKey))
  ]);
}

function radioGroup(titleKey: string, key: RadioKey, options: RadioOption[]) {
  return m(".settings-group", [
    m("h2.group-title", getTranslation(titleKey)),
    m(".option-list", options.filter(o => !o.unlocked || o.unlocked()).map(o =>
      m("label.option-list-item", [
        m("input", { type: "radio", name: key, value: o.value, checked: draft[key] === o.value, onchange: () => { draft[key] = o.value; } }),
        m("img.option-list-item-image", { src: o.image, alt: "" }),
        m("p.option-list-item-text", getTranslation(o.label))
      ])
    ))
  ]);
}

const ConfigurationPage = {
  oninit() {
    refreshDraftFromStorage();
  },

  oncreate() {
    setCurrentPath(m.route);
    m.redraw();
  },

  view: function () {
    return m(".content", [
      m(TabPanel, {
        title: getTranslation("main.settings.windows.settings.title"),
        tabs: [
          {
            label: getTranslation("main.settings.sub-windows.visual.title"),
            content: () => m("div", [
              m(".settings-group", [
                m("h2.group-title", getTranslation("main.settings.sub-windows.visual.content.visual-effects.title")),
                checkbox("staticEffect", "main.settings.sub-windows.visual.content.visual-effects.options.static", "static-effect"),
                checkbox("vignetteEffect", "main.settings.sub-windows.visual.content.visual-effects.options.vignette", "vignette-effect")
              ]),

              radioGroup("main.settings.sub-windows.visual.content.themes.title", "theme", themes),
              radioGroup("main.settings.sub-windows.visual.content.background.title", "background", background),
              radioGroup("main.settings.sub-windows.visual.content.sidebar.title", "sidebarPosition", sidebar)
            ])
          },
          {
            label: getTranslation("main.settings.sub-windows.audio.title"),
            content: () => m(".settings-group", [
              m("h2.group-title", getTranslation("main.settings.sub-windows.audio.content.audio")),

              checkbox("backgroundMusic", "main.settings.sub-windows.audio.content.backgroundMusic", "background-music-toggle"),

              m(".option.music-volume-option", [
                m("input.music-volume-slider", {
                  type: "range", id: "music-volume-slider", min: 0, max: 100, step: 1, value: draft.musicVolume, "aria-label": "Music volume",
                  oninput: (e: Event) => { draft.musicVolume = Number((e.target as HTMLInputElement).value); }
                }),
                m("label", { for: "music-volume-slider" }, getTranslation("main.settings.sub-windows.audio.content.musicVolume").replace("{value}", String(draft.musicVolume)))
              ]),

              checkbox("soundsEffects", "main.settings.sub-windows.audio.content.soundsEffects", "sound-effects-toggle")
            ])
          },
          {
            label: getTranslation("main.settings.sub-windows.others.title"),
            content: () => m(".settings-group", [
              m(".settings-group", [
                m("h2.group-title", getTranslation("main.settings.sub-windows.others.content.languages")),

                m(".option", [
                  m(".buttons-list", [
                    m("button.button", { onclick: () => draft.language = "es" }, "Español"),
                    m("button.button", { onclick: () => draft.language = "en" }, "English")
                  ]),
                  m("p", draft.language)
                ])
              ])
            ])
          }
        ],
        outTab: m(".configuration-buttons", [
          m("button.button", { onclick: () => confirmSettings() }, getTranslation("main.settings.windows.settings.buttonConfirm")),
          m("button.button", { onclick: () => restartSettings() }, getTranslation("main.settings.windows.settings.buttonReset"))
        ])
      })
    ]);
  }
};

export default ConfigurationPage;
