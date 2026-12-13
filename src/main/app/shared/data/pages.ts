interface Pages {
  path: string
  icon: string
  shortcut: string | null
  visible: boolean
}

export const PAGES: Pages[] = [
  { path: "/home", icon: "home", shortcut: "1", visible: true },
  { path: "/projects", icon: "proyect", shortcut: "2", visible: true },
  { path: "/webmaster", icon: "user", shortcut: "3", visible: true },
  { path: "/contact", icon: "contact", shortcut: "4", visible: true },
  { path: "/links", icon: "link", shortcut: "5", visible: true },
  { path: "/achievements", icon: "achievement", shortcut: "6", visible: true },
  { path: "/configuration", icon: "settings", shortcut: "7", visible: true },
  { path: "/404", icon: "no-icon", shortcut: null, visible: false }
];
