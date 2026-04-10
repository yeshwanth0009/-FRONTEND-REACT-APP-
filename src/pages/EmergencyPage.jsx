function EmergencyPage() {
  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Emergency Provisions</h2>

        <div className="row mt-4">
          <div className="col-md-4 mb-4">
            <div className="info-tile">
              <h4>National Emergency</h4>
              <p>
                Declared under Article 352 in case of war, external aggression, or armed rebellion.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="info-tile">
              <h4>State Emergency</h4>
              <p>
                Declared under Article 356 when constitutional machinery fails in a state.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="info-tile">
              <h4>Financial Emergency</h4>
              <p>
                Declared under Article 360 when the financial stability of India is threatened.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmergencyPage;