function LegalInsightsPage() {
  const insights = [
    "Article 21 and Right to Life",
    "Article 14 and Equality",
    "Article 32 and Constitutional Remedies",
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Legal Insights</h2>
        <p className="section-text">Read expert constitutional interpretation.</p>

        <div className="row mt-4">
          {insights.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>{item}</h4>
                <p>Expert-oriented constitutional explanation for public understanding.</p>
                <button className="btn official-btn-dark mt-2">Read Insight</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LegalInsightsPage;