import { useState } from "react";

function ContentPage() {
  const [selectedSection, setSelectedSection] = useState("preamble");

  const sections = {
    preamble: {
      title: "Preamble",
      content: (
        <>
          <p>
            The Preamble introduces the Constitution and expresses the ideals of the Indian State.
            It declares India to be Sovereign, Socialist, Secular, Democratic, and Republic.
          </p>
          <p>
            It secures Justice, Liberty, Equality, and Fraternity for all citizens and serves as the
            guiding philosophy of the Constitution.
          </p>
        </>
      ),
    },
    rights: {
      title: "Fundamental Rights",
      content: (
        <>
          <p>Fundamental Rights protect liberty, equality, and dignity.</p>
          <ul>
            <li>Right to Equality</li>
            <li>Right to Freedom</li>
            <li>Right against Exploitation</li>
            <li>Freedom of Religion</li>
            <li>Cultural and Educational Rights</li>
            <li>Right to Constitutional Remedies</li>
          </ul>
        </>
      ),
    },
    duties: {
      title: "Fundamental Duties",
      content: (
        <>
          <p>Fundamental Duties are listed in Article 51A and guide responsible citizenship.</p>
          <ul>
            <li>Respect Constitution and national symbols</li>
            <li>Protect sovereignty and unity</li>
            <li>Promote harmony</li>
            <li>Protect environment</li>
            <li>Develop scientific temper</li>
          </ul>
        </>
      ),
    },
    directive: {
      title: "Directive Principles",
      content: (
        <>
          <p>
            Directive Principles guide the State in building a welfare society and promoting
            social and economic justice.
          </p>
        </>
      ),
    },
    articles: {
      title: "Important Articles",
      content: (
        <>
          <p><b>Article 14:</b> Equality before law</p>
          <p><b>Article 19:</b> Freedom rights</p>
          <p><b>Article 21:</b> Right to life</p>
          <p><b>Article 32:</b> Constitutional remedies</p>
          <p><b>Article 51A:</b> Fundamental duties</p>
          <p><b>Article 368:</b> Amendment procedure</p>
        </>
      ),
    },
    structure: {
      title: "Government Structure",
      content: (
        <>
          <p>
            The Constitution establishes a parliamentary democracy with Legislature,
            Executive, and Judiciary, along with federal division of powers.
          </p>
        </>
      ),
    },
    judiciary: {
      title: "Judiciary",
      content: (
        <>
          <p>
            The judiciary protects the Constitution and ensures rule of law through the
            Supreme Court, High Courts, and subordinate courts.
          </p>
        </>
      ),
    },
    emergency: {
      title: "Emergency Provisions",
      content: (
        <>
          <p>Emergency provisions cover National, State, and Financial Emergencies.</p>
        </>
      ),
    },
    amendments: {
      title: "Amendments",
      content: (
        <>
          <p>
            Amendments allow the Constitution to adapt to changing needs while preserving
            its basic structure.
          </p>
        </>
      ),
    },
  };

  const menuItems = [
    { key: "preamble", label: "Preamble" },
    { key: "rights", label: "Fundamental Rights" },
    { key: "duties", label: "Fundamental Duties" },
    { key: "directive", label: "Directive Principles" },
    { key: "articles", label: "Important Articles" },
    { key: "structure", label: "Government Structure" },
    { key: "judiciary", label: "Judiciary" },
    { key: "emergency", label: "Emergency Provisions" },
    { key: "amendments", label: "Amendments" },
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Constitution Content Dashboard</h2>
        <p className="section-text">Select a constitutional category to read its summary.</p>

        <div className="row mt-4">
          <div className="col-md-4 mb-4">
            <div className="info-tile">
              <h4>Constitution Sections</h4>
              <div className="d-grid gap-2 mt-3">
                {menuItems.map((item) => (
                  <button
                    key={item.key}
                    className="btn btn-outline-dark text-start"
                    onClick={() => setSelectedSection(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="col-md-8 mb-4">
            <div className="info-tile">
              <h4>{sections[selectedSection].title}</h4>
              {sections[selectedSection].content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContentPage;