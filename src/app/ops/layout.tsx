import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PanelInterno } from "@/components/panel-interno";

// El panel se puede instalar como app aparte, con su propio icono: la g con «ops» bajo el anillo.
export const metadata: Metadata = {
  title: "Panel interno · Centiox",
  applicationName: "Centiox Ops",
  manifest: "/panel.webmanifest",
  icons: { icon: [{ url: "/centiox-ops-64.png", sizes: "64x64" }, { url: "/centiox-ops-192.png", sizes: "192x192" }], apple: "/centiox-ops-180.png" },
  appleWebApp: { capable: true, title: "Centiox Ops", statusBarStyle: "default" },
  robots: { index: false, follow: false },
};

export default function CapaDelPanel({ children }: { children: ReactNode }) {
  return <PanelInterno>{children}</PanelInterno>;
}
