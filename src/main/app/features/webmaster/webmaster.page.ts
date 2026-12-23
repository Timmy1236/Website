import m from "mithril";
import { loadStatus } from "./webmaster.discord.ts";
import { setCurrentPath } from "../../shared/services/dynamic-meta.ts";
import { parseBBCode } from "../../shared/utils/bbcode.ts";
import { getTranslation } from "../../shared/services/i18n-translate.ts";
import { click } from "./webmaster.profile-clicker.ts";
import { panel } from "../../shared/components/panels.ts";
import { createImageOverlay } from "../../shared/components/image-overlay.ts";

interface Tag {
  text: string
  icon: string
}

interface Cover {
  title: string
  cover: string
  coverPreview: string
  fact?: string
}

const tag = (text: string): Tag => ({
  text,
  icon: `/assets/main/images/pages/webmaster/icons/${text.toLowerCase()}.svg`
});

const cover = (category: string, name: string, title: string): Cover => ({
  title,
  cover: `/assets/main/images/pages/webmaster/covers/${category}/${name}.webp`,
  coverPreview: `/assets/main/images/pages/webmaster/covers/${category}/preview_${name}.webp`,
  fact: `main.webmaster.windows.interest.${category}.${name}`
});

function tagList(tags: Tag[]) {
  return m(".scroll-tag-container", tags.map(item =>
    m(".tag", [m("img", { src: item.icon, alt: "" }), m("span", item.text)])
  ));
}

function coverGallery(covers: Cover[], altText: string) {
  return m(".gallery-container", { style: "--gallery-width: 100; --gallery-height: 150;" }, covers.map(item =>
    m("button.gallery-item", {
      type: "button",
      onclick: () => createImageOverlay({ image: item.cover, title: item.title, description: item.fact, previewWidth: 600 })
    }, m("img.gallery-image", { src: item.coverPreview, alt: `${altText}: ${item.title}` }))
  ));
}

const webmasterPage = {
  oncreate() {
    setCurrentPath(m.route);
  },

  view: function () {
    return m(".content", [
      m(".panel-grid-2", { style: "--panel-col-1:300px; --panel-col-2:1fr;" }, [
        m(panel, {
          title: getTranslation("main.webmaster.windows.profile.title"),
          content: m(".profile-panel-content", [
            m(".profile-header", [
              m(".profile-avatar",
                m("img#pfp", { onclick: () => click(), "data-sound-click": "squeak", src: "/assets/main/images/pages/webmaster/badware.webp", alt: "A 'Die of Death' badware plush toy" })
              ),
              m(".profile-info", [
                m("h2.profile-username", "Timmy1236"),
                m("p.profile-status#status", { "data-tooltip": "tooltip.pages.webmaster.profile.status", onclick: loadStatus }, "Status")
              ])
            ]),
            m(".profile-section", [
              m(".profile-socials", [
                m("a.profile-social-icon", { href: "https://github.com/Timmy1236" }, [
                  m("img", { src: "/assets/main/images/icons/socials/github.webp", alt: "GitHub" })
                ]),
                m("a.profile-social-icon", { href: "https://discordapp.com/users/375889010419171328" }, [
                  m("img", { src: "/assets/main/images/icons/socials/discord.webp", alt: "Discord" })
                ]),
                m("a.profile-social-icon", { href: "https://steamcommunity.com/id/Timmy1236/" }, [
                  m("img", { src: "/assets/main/images/icons/socials/steam.webp", alt: "Steam" })
                ]),
                m("a.profile-social-icon", { href: "https://www.roblox.com/users/89179192/profile" }, [
                  m("img", { src: "/assets/main/images/icons/socials/roblox.webp", alt: "Roblox" })
                ])
              ])
            ])
          ])
        }),
        m(panel, {
          title: getTranslation("main.webmaster.windows.about-me.title"),
          content: m("p", m.trust(parseBBCode(getTranslation("main.webmaster.windows.about-me.description"))))
        })
      ]),

      // === [Tech stack] ===
      m(panel, {
        title: getTranslation("main.webmaster.windows.tech-stack.title"),
        content: [
          m("h2", getTranslation("main.webmaster.windows.tech-stack.list.languages")),
          tagList([tag("TypeScript"), tag("JavaScript"), tag("HTML"), tag("CSS"), tag("Java"), tag("CSharp"), tag("GDScript"), tag("Python"), tag("Lua")]),

          m("h2", getTranslation("main.webmaster.windows.tech-stack.list.infra")),
          tagList([tag("RedHat"), tag("Debian"), tag("MySQL"), tag("MariaDB"), tag("SQLite")]),

          m("h2", getTranslation("main.webmaster.windows.tech-stack.list.software")),
          tagList([tag("Godot"), tag("Blender"), tag("Krita"), tag("Aseprite")])
        ]
      }),

      m(panel, {
        title: getTranslation("main.webmaster.windows.interest.title"),
        content: [
          m("h2", getTranslation("main.webmaster.windows.interest.list.games")),
          coverGallery([cover("games", "votv", "Voices of The Void"), cover("games", "minecraft", "Minecraft"), cover("games", "hytale", "Hytale"), cover("games", "terraria", "Terraria"), cover("games", "warframe", "Warframe"), cover("games", "roblox", "Roblox"), cover("games", "isaac", "The Binding of Isaac Rebrith"), cover("games", "hl2", "Half-Life 2"), cover("games", "tf2", "Team Fortress 2"), cover("games", "portal1", "Portal"), cover("games", "portal2", "Portal 2"), cover("games", "scp", "SCP"), cover("games", "gtav", "Grand Theft Auto V")], "A clickable cover art image for the game"),

          m("h2", getTranslation("main.webmaster.windows.interest.list.series")),
          coverGallery([cover("series", "tres-acordes", "Tres Acordes"), cover("series", "smiling-friends", "Smiling Friends"), cover("series", "tadc", "The Amazing Digital Circus"), cover("series", "salad-fingers", "Salad Fingers"), cover("series", "madness-combat", "Madness Combat"), cover("series", "black-mirror", "Black Mirror")], "A clickable cover art image for the series"),

          m("h2", getTranslation("main.webmaster.windows.interest.list.movies")),
          coverGallery([cover("movies", "hail-mary", "Project Hail Mary"), cover("movies", "interstellar", "Interstellar"), cover("movies", "chappie", "Chappie")], "A clickable cover art image for the movie")
        ]
      })
    ]);
  }
};

export default webmasterPage;
