export interface ColorScheme {
  background: string;
  white: string;
  textColor: string;
  lightTextColor: string;
  primary: string;
  tertiary: string;
  blue: string;
}

export interface Colors {
  light: ColorScheme;
  dark: ColorScheme;
}

const colors: Colors = {
  light: {
    background: "#FAFAFA",
    white: "#FFFFFF",
    textColor: "#494C6B",
    lightTextColor: "#9495A5",
    primary: "#55DDFF",
    tertiary: "#C058F3",
    blue: "#3a7bfd",
  },
  dark: {
    background: "#171823",
    white: "#25273D",
    textColor: "#C8CBE7",
    lightTextColor: "#5B5E7E",
    primary: "#55DDFF",
    tertiary: "#C058F3",
    blue: "#3a7bfd",
  },
};

export default colors;