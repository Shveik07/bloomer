"use client";

import "./globals.css";
import AuthContext from "../context/AuthContext";
import { ThemeProvider } from "../context/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { I18nextProvider } from "react-i18next";
import i18n from "../lib/i18n";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="W8PZgrE7Q2BakSqgrV4BzIPCsdd70VAnNhFYXV4kHZA"
        />
      </head>
      <body className="antialiased">
        <I18nextProvider i18n={i18n}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <AuthContext>
              {children}
              <Toaster />
            </AuthContext>
          </ThemeProvider>
        </I18nextProvider>
      </body>
    </html>
  );
}
