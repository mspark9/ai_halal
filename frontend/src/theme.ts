import { createTheme, MantineColorsTuple } from "@mantine/core";

const halalGreen: MantineColorsTuple = [
  "#ecfdf3",
  "#d1fadf",
  "#a6f4c5",
  "#6ce9a6",
  "#32d583",
  "#12b76a",
  "#039855",
  "#027a48",
  "#05603a",
  "#054f31",
];

export const theme = createTheme({
  primaryColor: "halalGreen",
  primaryShade: { light: 6, dark: 4 },
  colors: { halalGreen },
  defaultRadius: "md",
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Pretendard Variable', Pretendard, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  headings: {
    fontWeight: "700",
    sizes: {
      h1: { fontSize: "3.25rem", lineHeight: "1.15" },
      h2: { fontSize: "2.25rem", lineHeight: "1.2" },
      h3: { fontSize: "1.5rem", lineHeight: "1.3" },
    },
  },
});
