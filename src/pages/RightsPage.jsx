function RightsPage() {
  const rights = [
    {
      title: "Right to Equality",
      articles: "Articles 14 to 18",
      desc: "Provides equality before law, equal protection of laws, prohibition of discrimination, equality of opportunity in public employment, abolition of untouchability, and abolition of titles."
    },
    {
      title: "Right to Freedom",
      articles: "Articles 19 to 22",
      desc: "Includes freedom of speech and expression, assembly, association, movement, residence, and profession. It also provides protection in respect of conviction for offences and safeguards against arbitrary arrest."
    },
    {
      title: "Right against Exploitation",
      articles: "Articles 23 and 24",
      desc: "Prohibits human trafficking, forced labour, and child labour in hazardous employment."
    },
    {
      title: "Right to Freedom of Religion",
      articles: "Articles 25 to 28",
      desc: "Guarantees freedom of conscience and the right to profess, practice, and propagate religion, subject to public order, morality, and health."
    },
    {
      title: "Cultural and Educational Rights",
      articles: "Articles 29 and 30",
      desc: "Protects the language, script, and culture of minorities and allows them to establish and administer educational institutions."
    },
    {
      title: "Right to Constitutional Remedies",
      articles: "Article 32",
      desc: "Allows citizens to approach the Supreme Court for enforcement of Fundamental Rights through writs."
    }
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Fundamental Rights</h2>
        <p className="section-text">
          Fundamental Rights are basic human freedoms guaranteed by the Constitution.
          They protect liberty, equality, dignity, and justice.
        </p>

        <div className="row mt-4">
          {rights.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>{item.title}</h4>
                <p><b>{item.articles}</b></p>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <h4>Why Fundamental Rights matter</h4>
          <p>
            They protect citizens from arbitrary action by the State, promote individual freedom,
            and form the foundation of democratic life in India.
          </p>
        </div>
      </div>
    </div>
  );
}

export default RightsPage;