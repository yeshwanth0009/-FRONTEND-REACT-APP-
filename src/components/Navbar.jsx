import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="gov-top-strip">
        Government of India Inspired Constitutional Awareness Platform
      </div>

      <header className="main-header">
        <div className="container">
          <div className="header-grid">
            <div className="header-emblem">
              <img src="/emblem.png" alt="Government Emblem" />
            </div>

            <div className="text-center">
              <h1 className="portal-title">SAMVIDHAN CONNECT</h1>
              <p className="portal-subtitle">Constitution Awareness Portal</p>
              <p className="portal-ministry-line">
                Justice • Liberty • Equality • Fraternity
              </p>
            </div>

            <div className="header-logo">
              <img src="/logo.png" alt="Samvidhan Connect Logo" />
            </div>
          </div>
        </div>
      </header>

      <div className="official-banner">
        National Constitutional Awareness Initiative
      </div>

      <nav className="navbar navbar-expand-lg official-navbar">
        <div className="container justify-content-center">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item">
              <Link className="nav-link official-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link official-link" to="/content">Constitution</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link official-link" to="/quiz">Quizzes</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link official-link" to="/discussions">Discussions</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link official-link" to="/legal-insights">Legal Insights</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link official-link" to="/ai-chat">AI Chat</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link official-link" to="/login">Login</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link official-link" to="/register">Register</Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;