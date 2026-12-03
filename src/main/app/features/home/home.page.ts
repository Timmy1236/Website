import m from "mithril";
import { getLatest } from "./home.latest.ts";
import { getTranslation } from "../../shared/services/i18n-translate.ts";
import { parseBBCode } from "../../shared/utils/bbcode.ts";
import { setCurrentPath } from "../../shared/services/dynamic-meta.ts";
import { panel } from "../../shared/components/panels.ts";

export interface Entry {
  title: string
  url: string
  date: string
  description: string
  preview: string
}

export interface Latest {
  blog: Entry
  changelog: Entry
}

const Home = {
  latest: null as Latest | null,
  error: false,

  oncreate() {
    setCurrentPath(m.route, "home");
  },

  oninit: function () {
    getLatest().then((data: Latest) => {
      this.latest = data;
      m.redraw();
    }).catch(() => {
      this.error = true;
      m.redraw();
    });
  },

  view: function () {
    return m(".content", [
      m(panel, {
        title: getTranslation("main.home.windows.welcome.title"),
        content: [
          m("p", m.trust(parseBBCode(getTranslation("main.home.windows.welcome.description"))))
        ]
      }),

      m(".panel-grid-2", {
        style: "--panel-col-1:1fr; --panel-col-2:1fr;"
      }, [

        // ==== CHANGELOG ====
        m(panel, {
          title: getTranslation("main.home.windows.latestChangelog.title"),
          content: [
            this.error
              ? m("p", getTranslation("main.home.error"))
              : this.latest
                ? m("div.entry-content", [
                  m("div", [
                    m(".entry-header", [
                      m("a.entry-title", { href: "/library" + this.latest.changelog.url }, this.latest.changelog.title),
                      m("p.entry-date", this.latest.changelog.date)
                    ]),
                    m("p", this.latest.changelog.description)
                  ]),
                  m("div", [
                    m("img.entry-image", { src: this.latest.changelog.preview })
                  ])
                ])
                : m("p", getTranslation("main.home.loading"))
          ]
        }),

        // ==== BLOG ====
        m(panel, {
          title: getTranslation("main.home.windows.latestBlog.title"),
          content: [
            this.error
              ? m("p", getTranslation("main.home.error"))
              : this.latest
                ? m("div.entry-content", [
                  m("div", [
                    m(".entry-header", [
                      m("a.entry-title", { href: "/library" + this.latest.blog.url }, this.latest.blog.title),
                      m("p.entry-date", this.latest.blog.date)
                    ]),
                    m("p", this.latest.blog.description)
                  ]),
                  m("div", [
                    m("img.entry-image", { src: this.latest.blog.preview })
                  ])
                ])
                : m("p", getTranslation("main.home.loading"))
          ]
        })
      ])
    ]);
  }
};

export default Home;
