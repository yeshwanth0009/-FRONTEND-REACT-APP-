function DiscussionPage() {
  const discussions = [
    {
      title: "Importance of the Preamble",
      description: "Discuss how the Preamble reflects the ideals of the Constitution.",
    },
    {
      title: "Why Fundamental Rights matter",
      description: "Understand how rights protect citizens in a democratic society.",
    },
    {
      title: "Role of Duties in civic life",
      description: "Explore why responsibilities are essential along with rights.",
    },
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Discussion Forum</h2>
        <p className="section-text">Engage in constitutional awareness discussions.</p>

        <div className="row mt-4">
          {discussions.map((item, index) => (
            <div key={index} className="col-md-6 mb-4">
              <div className="info-tile">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <button className="btn official-btn-dark mt-2">Open Discussion</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DiscussionPage;