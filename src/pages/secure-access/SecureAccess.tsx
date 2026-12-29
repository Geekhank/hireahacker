import { useState } from "react";
import "./SecureAccess.css";

export default function SecureAccess() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [checked, setChecked] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecked(true);
  }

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
          Complete this access compatibility check to see whether this service is available on your device.
        </p>

        {!checked ? (
          <form className="secure-access-form" onSubmit={handleSubmit}>
            <label htmlFor="access-name">Full name</label>
            <input id="access-name" name="name" autoComplete="name" value={name}
              onChange={(event) => setName(event.target.value)} placeholder="Enter your name" required />
            <label htmlFor="access-email">Email address</label>
            <input id="access-email" name="email" type="email" autoComplete="email" value={email}
              onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email address" required />
            <p className="secure-access-privacy">This is an access compatibility check, not an account sign-in. It does not ask for, transmit, or store passwords. The details entered here stay in this page and are not submitted to a server.</p>
            <button className="secure-access-button" type="submit">Log in <span aria-hidden="true">→</span></button>
          </form>
        ) : (
          <div className="secure-access-result" role="status" aria-live="polite">
            <span className="secure-access-result-icon" aria-hidden="true">!</span>
            <h2>Not compatible with your device.</h2>
            <p>This access page cannot continue on the device or browser currently being used.</p>
            <button className="secure-access-button" type="button" onClick={() => setChecked(false)}>Try again</button>
          </div>
        )}
        <a className="secure-access-home" href="/">Return to homepage</a>
      </div>
      <footer>© {new Date().getFullYear()} HireGeekHackers · Private client access</footer>
    </main>
  );
}
