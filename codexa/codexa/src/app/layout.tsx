import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Shell } from "@/components/Shell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CODEXA: learn to code by writing code", template: "%s | CODEXA" },
  description: "Free, practical programming courses in Python, HTML, CSS and JavaScript, with a code playground and challenges that check your answers.",
};
export const viewport: Viewport = { themeColor: "#0b1a1d", colorScheme: "dark" };
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
