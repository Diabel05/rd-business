import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RK Business | L'élégance a son parfum",
  description:
    "Découvrez la collection de parfums RK Business, des signatures olfactives sélectionnées avec soin.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
