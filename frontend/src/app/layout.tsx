
import "./globals.css";
import Navbar from "./component/NavBar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr-FR">
      <body>
        {children}
      </body>
    </html>
  );
}