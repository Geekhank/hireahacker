import "./SecureAccess.css";

export default function SecureAccess() {
  return (
    <main className="secure-access-page">
      <div className="secure-access-card">
        <a className="secure-access-brand" href="/" aria-label="HireGeekHackers home">
          <span className="secure-access-mark">H</span>
          <span>HIRE<span className="secure-access-accent">GEEK</span>HACKERS</span>
        </a>

        <div className="secure-access-eyebrow">PRIVATE CLIENT SERVICES</div>
        <h1>Secure access</h1>
        <p className="secure-access-lead">
          Access to protected client resources is arranged directly with the
          HireGeekHackers team.
        </p>

        <div className="secure-access-notice">
          <span className="secure-access-lock" aria-hidden="true">⌑</span>
          <div>
            <strong>Access by invitation</strong>
            <p>For your security, this page does not request or store passwords.</p>
          </div>
        </div>

        <a className="secure-access-button" href="/contact-us">
          Contact our team
          <span aria-hidden="true">→</span>
        </a>
        <a className="secure-access-home" href="/">Return to homepage</a>
      </div>
      <footer>© {new Date().getFullYear()} HireGeekHackers · Private client access</footer>
    </main>
  );
}
