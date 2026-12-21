type LogLevel = "INFO" | "ERROR" | "ADVERTENCIA" | "DEBUG";

const BASE_STYLES = [
  "font-family: Verdana, sans-serif; padding: 2px 5px;",
  "font-family: Verdana, sans-serif; padding: 2px 5px;",
  "font-family: Verdana, sans-serif; margin-top: 4px;"
];

export function cLog(type: LogLevel, scriptName: string, text: string, errorObj?: unknown) {
  const STYLES = [...BASE_STYLES];
  switch (type) {
    case "INFO":
      STYLES[0] += "background-color: #2b3f57; color: white;";
      STYLES[1] += "background-color: #233447; color: white;";

      console.info(`%c${type}%c${scriptName}%c\n${text}`, ...STYLES);
      break;
    case "ERROR":
      STYLES[0] += "background-color: #421111; color: #ff5959;";
      STYLES[1] += "background-color: #330d0d; color: #ff5959;";

      if (errorObj) {
        console.error(`%c${type}%c${scriptName}%c\n${text}`, ...STYLES);
        console.error(errorObj);
      }
      else {
        console.error(`%c${type}%c${scriptName}%c\n${text}`, ...STYLES);
      }
      break;
    case "ADVERTENCIA":
      STYLES[0] += "background-color: #8a5e24; color: #ffdc74;";
      STYLES[1] += "background-color: #6e4b1d; color: #ffdc74;";

      console.warn(`%c${type}%c${scriptName}%c\n${text}`, ...STYLES);
      break;
    case "DEBUG":
    default:
      STYLES[0] += "background-color: #2B5748; color: white;";
      STYLES[1] += "background-color: #204237; color: white;";

      console.log(`%c${type}%c${scriptName}%c\n${text}`, ...STYLES);
      break;
  }
}
