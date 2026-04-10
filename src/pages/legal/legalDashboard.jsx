function legalDashboard() {
  const items = [
    "Publish legal insights for public understanding",
    "Explain constitutional Articles and principles",
    "Support awareness through interpretation",
    "Clarify citizen constitutional queries",
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Legal Expert Portal</h2>
        <p className="section-text">
          Legal experts use this portal to provide constitutional guidance and interpretation.
        </p>

        <div className="row mt-4">
          {items.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>Legal Expert Function {index + 1}</h4>
                <p>{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default legalDashboard;