function CitizenDashboard() {
  const items = [
    "Read Constitution sections in simplified form",
    "Take awareness quizzes",
    "Join public discussions",
    "Use AI chat to ask questions",
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Citizen Portal</h2>
        <p className="section-text">
          Citizens use this portal to understand the Constitution, learn civic responsibilities,
          and access awareness resources.
        </p>

        <div className="row mt-4">
          {items.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>Citizen Service {index + 1}</h4>
                <p>{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CitizenDashboard;