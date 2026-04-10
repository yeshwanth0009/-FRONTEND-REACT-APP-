function AmendmentsPage() {
  const amendments = [
    {
      title: "42nd Amendment (1976)",
      desc: "Known as the Mini-Constitution. Added Socialist, Secular, and Integrity in the Preamble and expanded central powers."
    },
    {
      title: "44th Amendment (1978)",
      desc: "Restored democratic safeguards after Emergency and changed the right to property from a Fundamental Right to a legal right."
    },
    {
      title: "73rd Amendment (1992)",
      desc: "Gave constitutional status to Panchayati Raj institutions."
    },
    {
      title: "74th Amendment (1992)",
      desc: "Gave constitutional status to Municipal bodies."
    },
    {
      title: "86th Amendment (2002)",
      desc: "Inserted Article 21A and made education a Fundamental Right for children."
    }
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Constitutional Amendments</h2>
        <p className="section-text">
          Amendments help the Constitution adapt to social, political, and economic changes.
          Article 368 provides the procedure for amendment.
        </p>

        <div className="row mt-4">
          {amendments.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AmendmentsPage;