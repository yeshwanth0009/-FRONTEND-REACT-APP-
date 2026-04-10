function Educatordashboard() {
  const items = [
    "Prepare simplified constitutional learning content",
    "Guide civic awareness sessions",
    "Create educational quizzes",
    "Support public constitutional literacy",
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Educator Portal</h2>
        <p className="section-text">
          Educators use this portal to guide structured constitutional education and awareness.
        </p>

        <div className="row mt-4">
          {items.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>Educator Function {index + 1}</h4>
                <p>{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Educatordashboard;