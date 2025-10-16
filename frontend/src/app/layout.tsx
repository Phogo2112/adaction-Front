
import "./globals.css";
import Navbar from "../components/NavBar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header>
          <Navbar />  
        </header>
        <main>{children}</main>  
      </body>
    </html>
  );
}