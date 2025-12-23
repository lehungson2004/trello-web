import { extendTheme } from "@mui/material/styles";
import { deepOrange, orange, cyan, teal } from "@mui/material/colors";

const theme = extendTheme({
  trello: {
    appBarHeight: "48px",
    boardBarHeight: "58px",
  },

  colorSchemes: {
    light: {
      palette: {
        primary: teal,
        secondary: deepOrange,
      },
    },

    dark: {
      palette: {
        primary: cyan,
        secondary: orange,
      },
    },
  },

  colorSchemeSelector: "class",
});

export default theme;
