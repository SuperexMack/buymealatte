import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "./Components/Navbar";
import { Helper } from "./Helper";
import { GoogleOAuthProvider } from "@react-oauth/google";

export const metadata: Metadata = {
  title: "BuymeaLatte",
  description: `
BuyMeaLatte is a Web3 twist on the classic 
“Buy Me a Coffee” built specially for developers, 
by developers. It’s a platform where creators and 
developers can set up their profiles, integrate a 
“Buy Me a Latte” button into their websites, and 
receive direct support from their community through 
Solana transactions.BuyMeaLatte is a Web3 twist on 
the classic “Buy Me a Coffee” built specially for 
developers, by developers. It’s a platform where 
creators and developers can set up their profiles,
 integrate a “Buy Me a Latte” button into their 
 websites, and receive direct support from their
  community through Solana transactions.

`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=BBH+Sans+Bartle&family=Frijole&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Helper>
          <Navbar />
          {children}
        </Helper>
      </body>
    </html>
  );
}
