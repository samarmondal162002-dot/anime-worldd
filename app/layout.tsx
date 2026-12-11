import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = { title: "ANIME WORLD", description: "Discover anime and follow new episodes." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
