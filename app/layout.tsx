import "./globals.css";
import Script from "next/script";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      </head>
      <body>
        {/* Navigation Bar */}
        <nav className="navbar navbar-expand-lg py-3" style={{ backgroundColor: '#2C2C43', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="container">
            <a className="navbar-brand fw-bold text-white" href="#">DJ | Freelance NetSuite Developer</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
                <li className="nav-item"><a className="nav-link" href="#pricing">Pricing</a></li>
                <li className="nav-item"><a className="nav-link" href="#skills">Skills</a></li>
                <li className="nav-item"><a className="nav-link text-accent" href="#contact">Book & Contact</a></li>
              </ul>
            </div>
          </div>
        </nav>

        {children}

        {/* Footer */}
        <footer className="py-4 text-center" style={{ backgroundColor: '#2C2C43', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="container">
            <p className="mb-0 small text-white">© 2025 Freelance NetSuite Developer | Specialized Solutions. All Rights Reserved.</p>
          </div>
        </footer>

        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" strategy="lazyOnload" />
        <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}