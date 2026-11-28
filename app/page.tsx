import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <section className="welcome-card">
        <p className="welcome-label">Personal Website</p>
        <h1>Welcome to My Website</h1>
        <div className="welcome-actions">
          <Link className="nav-button" href="/profile">
            Profile
          </Link>
          <Link className="nav-button nav-button-light" href="/contact">
            Contact
          </Link>
        </div>
      </section>
    </main>
  );
}
