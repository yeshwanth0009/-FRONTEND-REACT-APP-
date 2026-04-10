function DirectivePrinciplesPage() {
  const principles = [
    {
      title: "Social Order",
      desc: "The State should promote welfare of the people by securing a social order based on justice—social, economic, and political."
    },
    {
      title: "Equal Pay for Equal Work",
      desc: "Men and women should receive equal pay for equal work."
    },
    {
      title: "Health and Nutrition",
      desc: "The State should improve public health and raise the level of nutrition and standard of living."
    },
    {
      title: "Free Legal Aid",
      desc: "The State should ensure equal justice and provide free legal aid to the poor and weaker sections."
    },
    {
      title: "Organization of Village Panchayats",
      desc: "The State should organize village panchayats and develop local self-government."
    },
    {
      title: "Protection of Environment",
      desc: "The State should protect and improve the environment and safeguard forests and wildlife."
    }
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Directive Principles of State Policy</h2>
        <p className="section-text">
          Directive Principles are guidelines to the State for establishing social and economic democracy.
          They are not enforceable by courts, but they are fundamental in governance.
        </p>

        <div className="row mt-4">
          {principles.map((item, index) => (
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

export default DirectivePrinciplesPage;