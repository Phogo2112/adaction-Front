
import "./globals.css";
import Navbar from "./component/NavBar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header>
          <Navbar />  {/* Navbar globale */}
        </header>
        <main>{children}</main>  {/* Contenu de la page actuelle */}
      </body>
    </html>
  );
}