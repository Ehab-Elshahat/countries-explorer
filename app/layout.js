/** @format */

import { Nunito_Sans } from "next/font/google";
import "./globals.css";

import ProviderTheme from "@/components/ThemeProvider";


const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "600", "800"],
});

export const metadata = {
  title: "REST Countries Next App",
  description: "REST Countries API with color theme switcher",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${nunito.className}  antialiased`}
      >
        <ProviderTheme>
         
          {children}
        </ProviderTheme>
      </body>
    </html>
  );
}
