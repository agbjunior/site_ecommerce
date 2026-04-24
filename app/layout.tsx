import { ReactNode } from "react";
import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
         <header>
            <h1>Nutrition health</h1>
            <nav>
              <a href="#home">Home</a>
              <a href="#sobre">Sobre</a>
              <a href="#produto">Produto</a>
            </nav>
                 </header>
               <main>
                `{children}`
               </main>

              <footer>&copy; 2026</footer>
      </body>
    </html>
  );
}