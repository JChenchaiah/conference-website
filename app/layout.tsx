import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Medical Conference 2026",
  description: "Global Medical Conference Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        {/* Navbar */}
        <nav className="navbar">
          <div className="container">

            <div className="logo">
            <Link href="/">MedicalConf</Link>  
            </div>

            <ul className="menu">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/speakers">Speakers</Link></li>
              <li><Link href="/schedule">Schedule</Link></li>
              <li><Link href="/register">Register</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>

          </div>
        </nav>

        {children}

        <footer className="footer">

<div className="container">

<p>© 2026 Global Medical Conference</p>

<p>Email: info@conference.com</p>

</div>

</footer>

      </body>
    </html>
  );
}