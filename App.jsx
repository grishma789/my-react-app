import { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    const exit = document.getElementById("quick-exit");
    if (exit) {
      exit.addEventListener("click", () => {
        window.location.replace("https://www.weather.com");
      });
    }
  }, []);

  return (
    <>
      <header>
        <div className="container nav">
          <div className="brand">
            <span className="dot"></span> <span>GRS Support</span>
          </div>
          <nav aria-label="Primary">
            <a href="#resources">Resources</a>
            <a href="#roles">Roles</a>
            <a href="#seek-help">Seek Help</a>
            <a href="#legal">Legal</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="hero" aria-labelledby="tagline">
          <h1 id="tagline">
            Gender-responsive mechanism to combat domestic violence
          </h1>
          <p>
            Access verified information on legal rights, support services, and
            confidential tools to seek help and stay safe. Built to advance
            gender equality and reduce health risks from domestic abuse.
          </p>
          <div className="cta-row">
            <a className="btn primary" href="#seek-help">
              I need help now
            </a>
            <a className="btn" href="#resources">
              Browse resources
            </a>
            <button className="btn safe" id="quick-exit">
              Quick Exit
            </button>
          </div>
        </section>

        {/* Resources Section */}
        <section id="resources" aria-labelledby="resources-title">
          <h2 id="resources-title">Information and resources</h2>
          <div className="grid">
            <article className="card">
              <h3>Know your rights</h3>
              <p>
                Plain-language summaries of protections, restraining orders, and
                reporting options.
              </p>
              <ul className="muted">
                <li>Emergency protections and safety planning</li>
                <li>How to document incidents securely</li>
                <li>Reporting pathways and what to expect</li>
              </ul>
            </article>
            <article className="card">
              <h3>Health & wellbeing</h3>
              <p>
                Guidance on physical and mental health impacts, with links to
                local clinics.
              </p>
              <ul className="muted">
                <li>24/7 crisis lines and tele-support</li>
                <li>Confidential screenings</li>
                <li>Safety for children and dependents</li>
              </ul>
            </article>
            <article className="card">
              <h3>Local services</h3>
              <p>
                Find shelters, counselling, legal aid, and social services in
                your area.
              </p>
              <ul className="muted">
                <li>Shelter availability and contacts</li>
                <li>Transportation and relocation support</li>
                <li>Financial and social assistance</li>
              </ul>
            </article>
          </div>
        </section>

        {/* Roles Section */}
        <section id="roles" aria-labelledby="roles-title">
          <h2 id="roles-title">User roles</h2>
          <div className="grid">
            <article className="card">
              <h3>Admin</h3>
              <p>Manage content, user roles, and platform security.</p>
              <ul className="muted">
                <li>Create and update resource articles</li>
                <li>Approve counsellors and legal advisors</li>
                <li>Audit logs and data access controls</li>
              </ul>
            </article>
            <article className="card">
              <h3>Victim/Survivor</h3>
              <p>
                Privately access resources, request help, and connect with
                services.
              </p>
              <ul className="muted">
                <li>Personalized safety plan builder</li>
                <li>Anonymous chat with counsellors</li>
                <li>Secure document vault</li>
              </ul>
            </article>
            <article className="card" id="legal">
              <h3>Legal Advisor</h3>
              <p>Offer legal advice and update legal resources.</p>
              <ul className="muted">
                <li>Explain legal options in simple terms</li>
                <li>Assist with evidence preparation</li>
                <li>Track application stages</li>
              </ul>
            </article>
          </div>
        </section>

        {/* Seek Help Section */}
        <section id="seek-help" aria-labelledby="seek-help-title">
          <h2 id="seek-help-title">Seek confidential help</h2>
          <div className="grid">
            <article className="card">
              <h3>Request support</h3>
              <p className="muted">
                This sample form demonstrates the structure; wire it to your
                backend later.
              </p>
              <form>
                <div>
                  <label htmlFor="role">I am</label>
                  <select id="role" name="role" required>
                    <option value="survivor">A victim / survivor</option>
                    <option value="friend">A friend or family member</option>
                    <option value="professional">
                      A professional seeking guidance
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="location">City / region</label>
                  <input
                    id="location"
                    name="location"
                    placeholder="e.g., Vijayawada"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="details">What do you need help with?</label>
                  <textarea
                    id="details"
                    name="details"
                    placeholder="Share only what you're comfortable sharing"
                  ></textarea>
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button type="submit" className="btn primary">
                    Send request
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => window.print()}
                  >
                    Print safety plan
                  </button>
                  <button type="button" className="btn safe" id="quick-exit">
                    Quick exit
                  </button>
                </div>
              </form>
            </article>
            <article className="card">
              <h3>Immediate assistance</h3>
              <p>
                If you or someone else is in danger, call your local emergency
                number now.
              </p>
              <ul className="muted">
                <li>Use a safe device and private browsing where possible</li>
                <li>Clear your history after visiting support sites</li>
                <li>Consider a trusted contact for check-ins</li>
              </ul>
            </article>
          </div>
        </section>
      </main>

      <footer className="container">
        <small>
          © {new Date().getFullYear()} GRS Support • Front-end React version.
        </small>
      </footer>
    </>
  );
}

export default App;
