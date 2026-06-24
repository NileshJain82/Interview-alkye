import localFont from "next/font/local";

export const soehne = localFont({
  src: [
    {
      path: "../../public/Fonts/text-soehne/test-soehne-extraleicht.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/Fonts/text-soehne/test-soehne-leicht.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/Fonts/text-soehne/test-soehne-buch.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/Fonts/text-soehne/test-soehne-kraftig.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/Fonts/text-soehne/test-soehne-halbfett.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/Fonts/text-soehne/test-soehne-fett.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/Fonts/text-soehne/test-soehne-extrafett.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-soehne",
});
