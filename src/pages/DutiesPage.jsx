function DutiesPage() {
  const duties = [
    "To abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem.",
    "To cherish and follow the noble ideals which inspired the national struggle for freedom.",
    "To uphold and protect the sovereignty, unity and integrity of India.",
    "To defend the country and render national service when called upon to do so.",
    "To promote harmony and the spirit of common brotherhood among all people of India.",
    "To value and preserve the rich heritage of our composite culture.",
    "To protect and improve the natural environment including forests, lakes, rivers and wildlife.",
    "To develop scientific temper, humanism and the spirit of inquiry and reform.",
    "To safeguard public property and to abjure violence.",
    "To strive towards excellence in all spheres of individual and collective activity.",
    "To provide opportunities for education to children between the age of six and fourteen years."
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Fundamental Duties</h2>
        <p className="section-text">
          Fundamental Duties are moral responsibilities of citizens toward the nation.
          They are listed in Article 51A.
        </p>

        <div className="row mt-4">
          {duties.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>Duty {index + 1}</h4>
                <p>{item}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <h4>Importance of Fundamental Duties</h4>
          <p>
            Duties encourage discipline, patriotism, civic responsibility, and respect for constitutional values.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DutiesPage;