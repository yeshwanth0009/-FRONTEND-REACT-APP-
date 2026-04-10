function JudiciaryPage() {
  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Judiciary</h2>

        <div className="row mt-4">
          <div className="col-md-6 mb-4">
            <div className="info-tile">
              <h4>Supreme Court</h4>
              <p>
                The Supreme Court is the highest court in India and the guardian of the Constitution.
              </p>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="info-tile">
              <h4>High Courts</h4>
              <p>
                High Courts operate at the state level and supervise subordinate courts.
              </p>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="info-tile">
              <h4>Judicial Review</h4>
              <p>
                Courts can review laws and government actions to check whether they are constitutional.
              </p>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="info-tile">
              <h4>Independence of Judiciary</h4>
              <p>
                Judicial independence ensures fairness, impartiality, and rule of law.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JudiciaryPage;