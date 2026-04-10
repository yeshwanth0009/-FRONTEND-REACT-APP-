import { Link } from "react-router-dom";

function Home() {
  const cards = [
    {
      icon: "📖",
      title: "Explore Constitution",
      desc: "Learn about the Preamble, Rights, Duties, Articles, structure, and constitutional values.",
      btn: "Explore Constitution",
      path: "/content",
      btnClass: "official-btn-dark",
    },
    {
      icon: "📝",
      title: "Take Quizzes",
      desc: "Strengthen constitutional literacy through structured assessments and topic-based practice.",
      btn: "Take Quizzes",
      path: "/quiz",
      btnClass: "official-btn-gold",
    },
    {
      icon: "💬",
      title: "Join Discussions",
      desc: "Participate in civic discussions and engage with public constitutional awareness topics.",
      btn: "Join Discussions",
      path: "/discussions",
      btnClass: "official-btn-dark",
    },
    {
      icon: "⚖️",
      title: "Read Legal Insights",
      desc: "Access expert interpretation of constitutional principles and important Articles.",
      btn: "Read Legal Insights",
      path: "/legal-insights",
      btnClass: "official-btn-dark",
    },
    {
      icon: "🤖",
      title: "Use AI Chat",
      desc: "Ask natural-language questions about the Constitution and receive guided answers.",
      btn: "Use AI Chat",
      path: "/ai-chat",
      btnClass: "official-btn-dark",
    },
    {
      icon: "🪪",
      title: "Register Portal Access",
      desc: "Register as Citizen, Educator, Admin, or Legal Expert and access role-based dashboards.",
      btn: "Register Now",
      path: "/register",
      btnClass: "official-btn-dark",
    },
  ];

  return (
    <div className="home-shell chakra-watermark-page">
      <div className="container">
        <div className="hero-frame">
          <div className="logo-wrap">
            <img src="/logo.png" alt="Samvidhan Connect Logo" />
            <div className="logo-caption"></div>
          </div>

          <h2 className="hero-title">National Constitutional Awareness Portal</h2>
          <p className="hero-subtitle">
            Empowering Citizens with Knowledge of the Indian Constitution
          </p>

          <div className="official-hero-banner">
            Justice • Liberty • Equality • Fraternity
          </div>

          <div className="row action-grid">
            {cards.map((card, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="action-card">
                  <div className="action-icon">{card.icon}</div>
                  <div className="tile-title">{card.title}</div>
                  <p className="tile-desc">{card.desc}</p>
                  <Link to={card.path} className={`btn mt-2 ${card.btnClass}`}>
                    {card.btn}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="official-card mt-4">
            <h3 className="section-heading">Portal Purpose</h3>
            <p className="section-text">
              This platform is designed to promote public understanding of the Indian Constitution
              through structured content, civic engagement, legal clarity, and AI-assisted learning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;