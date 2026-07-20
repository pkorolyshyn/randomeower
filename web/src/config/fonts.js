import { Karla } from "next/font/google";
import localFont from "next/font/local";

export const bodyFont = Karla({
  subsets: ["latin"],
  preload: true,
  variable: "--font-body",
});

export const brandFont = localFont({
  src: "../../public/fonts/brand.ttf",
  variable: "--font-brand",
});
