// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { OfferCreationProvider } from "features/offer-creation/OfferCreationContext";

export const metadata: Metadata = {
  title: { default: "TaskD", template: "%s | TaskD" },
  description: "Déléguez facilement les tâches n'importe quand et n'importe où",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <OfferCreationProvider>{children}</OfferCreationProvider>
      </body>
    </html>
  );
}