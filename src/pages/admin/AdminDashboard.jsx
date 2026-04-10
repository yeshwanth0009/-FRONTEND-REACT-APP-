function AdminDashboard() {
  const items = [
    "Manage users and platform roles",
    "Review awareness content",
    "Monitor public discussions",
    "Maintain platform governance and accuracy",
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Admin Portal</h2>
        <p className="section-text">
          Admin oversees system integrity, content quality, and overall platform control.
        </p>

        <div className="row mt-4">
          {items.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>Admin Function {index + 1}</h4>
                <p>{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;