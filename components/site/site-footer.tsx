import Link from "next/link"

// The footer of the site. The Industry 4.0 page is reached from here.
export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link className="fwm" href="/" aria-label="Graffs.io, home">graffs<i>.</i>io</Link>
            <p>Commercial intelligence for biopharma, with the evidence behind every finding.</p>
          </div>
          <nav aria-label="Footer">
            <div>
              <b>Solutions</b>
              <Link href="/solutions/patient-find">Patient Find</Link>
              <Link href="/solutions/market-access-intelligence">Market Access Intelligence</Link>
              <Link href="/solutions/adherence-intelligence">Adherence Intelligence</Link>
              <Link href="/solutions/notes-intelligence">Notes Intelligence</Link>
              <Link href="/solutions">All solutions</Link>
            </div>
            <div>
              <b>Product</b>
              <Link href="/platform">Platform</Link>
              <Link href="/model">Model</Link>
              <Link href="/security">Security</Link>
            </div>
            <div>
              <b>Company</b>
              <Link href="/about">About</Link>
              <Link href="/resources">Resources</Link>
              <a href="#contact">Contact</a>
            </div>
            <div>
              <b>Also from Graffs.io</b>
              <Link href="/industry">Graffs.io for Industry 4.0</Link>
              <a href="https://dataq.graffs.io/admin" target="_blank" rel="noopener noreferrer">Data questionnaire</a>
            </div>
          </nav>
        </div>
        <div className="foot-base">
          <p>Illustrations on this site use synthetic data, and product screens show sample data. No patient, customer or product is shown.</p>
          <p>© 2026 Graffs.io</p>
        </div>
      </div>
    </footer>
  )
}
