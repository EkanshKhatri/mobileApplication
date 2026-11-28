import { Platform } from "react-native";

export const typography = {
  fontFamily: Platform.select({
    android: "Roboto",
    ios: "System",
    default: "sans-serif",
  }),
  sizes: {
    micro: 10,
    caption: 12,
    bodySm: 13,
    body: 15,
    subtitle: 17,
    title: 20,
    header: 24,
  },
  weights: {
    regular: "400",
    medium: "500",
    semiBold: "600",
    bold: "700",
  },
};
