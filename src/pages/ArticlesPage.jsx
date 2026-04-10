function ArticlesPage() {
  const articles = [
    { article: "Article 14", title: "Equality before Law", desc: "Guarantees equality before the law and equal protection of the laws." },
    { article: "Article 19", title: "Freedoms", desc: "Guarantees freedoms such as speech, expression, assembly, association, movement, residence, and profession." },
    { article: "Article 21", title: "Life and Personal Liberty", desc: "Protects life and personal liberty except according to procedure established by law." },
    { article: "Article 21A", title: "Right to Education", desc: "Provides free and compulsory education for children between 6 and 14 years." },
    { article: "Article 25", title: "Freedom of Religion", desc: "Protects freedom of conscience and free profession, practice, and propagation of religion." },
    { article: "Article 32", title: "Constitutional Remedies", desc: "Allows citizens to approach the Supreme Court for enforcement of Fundamental Rights." },
    { article: "Article 51A", title: "Fundamental Duties", desc: "Lists the duties of every citizen." },
    { article: "Article 356", title: "President’s Rule", desc: "Allows President’s Rule in a state if constitutional machinery fails." },
    { article: "Article 368", title: "Amendment of Constitution", desc: "Lays down the procedure to amend the Constitution." }
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Important Articles of the Constitution</h2>
        <div className="row mt-4">
          {articles.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>{item.article}</h4>
                <p><b>{item.title}</b></p>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ArticlesPage;