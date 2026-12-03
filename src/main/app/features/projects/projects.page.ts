import m from "mithril";
import { createImageOverlay } from "../../shared/components/image-overlay.ts";
import { setCurrentPath } from "../../shared/services/dynamic-meta.ts";
import { getTranslation } from "../../shared/services/i18n-translate.ts";
import { panel } from "../../shared/components/panels.ts";

const Project = {
  oncreate() {
    setCurrentPath(m.route, "proyect");
  },

  view: function () {
    return m(".content", [
      m(panel, {
        title: getTranslation("main.projects.windows.dumpster.title"),
        content: [
          m(".project-header", [
            m(".project-icon", m("img", { src: "/assets/main/images/pages/projects/website/icon.webp", alt: "Website icon" })),
            m("h2.project-title", "Timmy's Dumpster")
          ]),

          m(".project-body", [
            m("p.project-description", getTranslation("main.projects.windows.dumpster.description"))
          ]),

          m(".gallery-container", { style: "--gallery-width: 320; --gallery-height: 200;" }, [
            m("a.gallery-item", { onclick: () => { createImageOverlay({ image: "/assets/main/images/pages/projects/website/1.0.0.png", title: "Timmy's Dumpster · v1.6", alt: "Website screenshot, version v1.6", previewWidth: 850, description: "main.projects.windows.dumpster.gallery.1-0-0" }); } }, [
              m("img.gallery-image", { src: "/assets/main/images/pages/projects/website/preview_1.0.0.webp" })
            ]),
            m("a.gallery-item", { onclick: () => { createImageOverlay({ image: "/assets/main/images/pages/projects/website/2.0.0.png", title: "Timmy's Dumpster · v2.0", alt: "Website screenshot, version v2.0", previewWidth: 850, description: "main.projects.windows.dumpster.gallery.2-0-0" }); } }, [
              m("img.gallery-image", { src: "/assets/main/images/pages/projects/website/preview_2.0.0.webp" })
            ]),
            m("a.gallery-item", { onclick: () => { createImageOverlay({ image: "/assets/main/images/pages/projects/website/2.1.0.png", title: "Timmy's Dumpster · v2.1", alt: "Website screenshot, version v2.1", previewWidth: 850, description: "main.projects.windows.dumpster.gallery.2-1-0" }); } }, [
              m("img.gallery-image", { src: "/assets/main/images/pages/projects/website/preview_2.1.0.webp" })
            ])
          ]),

          m(".projects-links", [
            m("a.button", { href: "https://github.com/Timmy1236/Website", target: "_blank", rel: "noopener noreferrer" }, m("img", { src: "/assets/main/images/icons/socials/github.png", alt: "" }), getTranslation("main.projects.sourceCode"))
          ])
        ]
      }),

      m(panel, {
        title: getTranslation("main.projects.windows.leafy.title"),
        content: [
          m(".project-header", [
            m(".project-icon", m("img", { src: "/assets/main/images/pages/projects/leafy/icon.webp", alt: "Leafy icon" })),
            m("h2.project-title", "Leafy")
          ]),

          m(".project-body", [
            m("p.project-description", getTranslation("main.projects.windows.leafy.description"))
          ]),

          m(".projects-links", [
            m("a.button", { href: "https://github.com/Timmy1236/Leafy", target: "_blank", rel: "noopener noreferrer" }, m("img", { src: "/assets/main/images/icons/socials/github.png", alt: "" }), getTranslation("main.projects.sourceCode"))
          ])
        ]
      }),

      m(panel, {
        title: getTranslation("main.projects.windows.autoinput.title"),
        content: [
          m(".project-header", [
            m(".project-icon", m("img", { src: "/assets/main/images/pages/projects/autoinput/icon.webp", alt: "AutoInput icon" })),
            m("h2.project-title", "AutoInput")
          ]),

          m(".project-body", [
            m("p.project-description", getTranslation("main.projects.windows.autoinput.description"))
          ]),

          m(".projects-links", [
            m("a.button", { href: "https://github.com/Timmy1236/AutoInput", target: "_blank", rel: "noopener noreferrer" }, m("img", { src: "/assets/main/images/icons/socials/github.png", alt: "" }), getTranslation("main.projects.sourceCode"))
          ])
        ]
      })
    ]);
  }
};

export default Project;
