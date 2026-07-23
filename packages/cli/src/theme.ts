export type ThemeColors = {
  primary: string;
  planMode: string;
  selection: string;
  thinking: string;
  success: string;
  error: string;
  info: string;
  background: string;
  dialogSurface: string;
  thinkingBorder: string;
  dimSeparator: string;
};

export type Theme = {
  name: string;
  colors: ThemeColors;
};

export const THEMES: Theme[] = [
  {
    name: "Nightfox",
    colors: {
      primary: "#56d6c2",
      planMode: "#cf8ef4",
      selection: "#89b4fa",
      thinking: "#cf8ef4",
      success: "#82e0aa",
      error: "#e74c5e",
      info: "#56d6c2",
      background: "#0d0d12",
      dialogSurface: "#1a1a24",
      thinkingBorder: "#384a34",
      dimSeparator: "#4e4e66",
    },
  },
  {
    name: "Mocha",
colors: {
  primary: "#CBA6F7",
  planMode: "#F5C2E7",
  selection: "#6C5CE7",
  thinking: "#F9E2AF",
  success: "#A6E3A1",
  error: "#F38BA8",
  info: "#89DCEB",
  background: "#1E1E2E",
  dialogSurface: "#181825",
  thinkingBorder: "#F5C2E7",
  dimSeparator: "#45475A",
}  },
  {
    name: "Macchiato",
colors: {
  primary: "#4FC3F7",
  planMode: "#64B5F6",
  selection: "#1976D2",
  thinking: "#81D4FA",
  success: "#66BB6A",
  error: "#EF5350",
  info: "#26C6DA",
  background: "#102A43",
  dialogSurface: "#16324F",
  thinkingBorder: "#42A5F5",
  dimSeparator: "#2F4F6F",
}  },
  {
    name: "Tokyo",
colors: {
  primary: "#7AA2F7",
  planMode: "#BB9AF7",
  selection: "#2E5AAC",
  thinking: "#E0AF68",
  success: "#9ECE6A",
  error: "#F7768E",
  info: "#7DCFFF",
  background: "#8ebe8f",
  dialogSurface: "#202331",
  thinkingBorder: "#FFB86C",
  dimSeparator: "#3A415A",
}  },
  {
    name: "Storm",
colors: {
  primary: "#90CAF9",
  planMode: "#B39DDB",
  selection: "#5C6BC0",
  thinking: "#FFE082",
  success: "#81C784",
  error: "#E57373",
  info: "#4FC3F7",
  background: "#2C3E50",
  dialogSurface: "#34495E",
  thinkingBorder: "#FFD54F",
  dimSeparator: "#566573",
}  },
  {
    name: "Nord",
colors: {
  primary: "#88C0D0",
  planMode: "#81A1C1",
  selection: "#5E81AC",
  thinking: "#503f1e",
  success: "#A3BE8C",
  error: "#BF616A",
  info: "#8FBCBB",
  background: "#e1e1e1",
  dialogSurface: "#a9afbe",
  thinkingBorder: "#ECEFF4",
  dimSeparator: "#4C566A",
}  },
  {
    name: "OneDark",
colors: {
  primary: "#61AFEF",
  planMode: "#C678DD",
  selection: "#528BFF",
  thinking: "#E5C07B",
  success: "#98C379",
  error: "#E06C75",
  info: "#56B6C2",
  background: "#282C34",
  dialogSurface: "#21252B",
  thinkingBorder: "#ABB2BF",
  dimSeparator: "#5C6370",
}  },
  {
    name: "Dracula",
    colors: {
        primary: "#FF79C6",
        planMode: "#BD93F9",
        selection: "#6272A4",
        thinking: "#FFB86C",
        success: "#50FA7B",
        error: "#FF5555",
        info: "#8BE9FD",
        background: "#282A36",
        dialogSurface: "#1E1F29",
        thinkingBorder: "#F8F8F2",
        dimSeparator: "#6272A4",
}  },
  {
    name: "Gruv",
colors: {
  primary: "#FABD2F",
  planMode: "#D3869B",
  selection: "#B57614",
  thinking: "#FE8019",
  success: "#B8BB26",
  error: "#FB4934",
  info: "#83A598",
  background: "#282828",
  dialogSurface: "#3C3836",
  thinkingBorder: "#FABD2F",
  dimSeparator: "#665C54",
}  },
  {
    name: "Pine",
colors: {
  primary: "#2ECC71",
  planMode: "#58D68D",
  selection: "#27AE60",
  thinking: "#ABEBC6",
  success: "#00E676",
  error: "#E74C3C",
  info: "#1ABC9C",
  background: "#102417",
  dialogSurface: "#1B4332",
  thinkingBorder: "#7DCEA0",
  dimSeparator: "#355E3B",
}  },
  {
    name: "Moon",
colors: {
  primary: "#9FA8DA",
  planMode: "#CE93D8",
  selection: "#7986CB",
  thinking: "#FFE082",
  success: "#A5D6A7",
  error: "#EF5350",
  info: "#81D4FA",
  background: "#232136",
  dialogSurface: "#2E294E",
  thinkingBorder: "#C5CAE9",
  dimSeparator: "#4A4E69",
}
  },
  {
    name: "Dragon",
colors: {
  primary: "#FF7043",
  planMode: "#9575CD",
  selection: "#FF9800",
  thinking: "#FFD54F",
  success: "#66BB6A",
  error: "#D32F2F",
  info: "#29B6F6",
  background: "#1B0F0A",
  dialogSurface: "#2E1A14",
  thinkingBorder: "#FFAB40",
  dimSeparator: "#5D4037",
}
  },
  {
    name: "Cyber",
    colors: {
        primary: "#00F5FF",
        planMode: "#FF00D4",
        selection: "#651FFF",
        thinking: "#FFEA00",
        success: "#00FF7F",
        error: "#FF1744",
        info: "#18FFFF",
        background: "#05000A",
        dialogSurface: "#140018",
        thinkingBorder: "#FF00D4",
        dimSeparator: "#7C4DFF",
}  },
  {
    name: "Solar",
    colors: {
      primary: "#268bd2",
      planMode: "#6c71c4",
      selection: "#073642",
      thinking: "#b58900",
      success: "#859900",
      error: "#dc322f",
      info: "#2aa198",
      background: "#002b36",
      dialogSurface: "#001e26",
      thinkingBorder: "#cb4b16",
      dimSeparator: "#586e75",
    },
  },
  {
    name: "Forest",
    colors: {
        primary: "#8BC34A",
        planMode: "#AED581",
        selection: "#689F38",
        thinking: "#DCEDC8",
        success: "#00E676",
        error: "#FF5252",
        info: "#4DB6AC",
        background: "#0F1F14",
        dialogSurface: "#1A2E20",
        thinkingBorder: "#9CCC65",
        dimSeparator: "#3C5A45",
}
  },
  {
    name: "Monokai",
    colors: {
        primary: "#A6E22E",
        planMode: "#AE81FF",
        selection: "#FD971F",
        thinking: "#E6DB74",
        success: "#A6E22E",
        error: "#F92672",
        info: "#66D9EF",
        background: "#272822",
        dialogSurface: "#1E1F1C",
        thinkingBorder: "#F8F8F2",
        dimSeparator: "#75715E",
        }  },
];

export const DEFAULT_THEME =
  THEMES.find((t) => t.name === "Nightfox") ?? THEMES[0];