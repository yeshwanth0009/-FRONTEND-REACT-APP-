function QuizPage() {
  const quizzes = [
    "Preamble Quiz",
    "Fundamental Rights Quiz",
    "Duties Quiz",
    "Articles Quiz",
  ];

  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Quiz Section</h2>
        <p className="section-text">Assess your constitutional knowledge.</p>

        <div className="row mt-4">
          {quizzes.map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="info-tile">
                <h4>{item}</h4>
                <p>Interactive learning assessment for constitutional awareness.</p>
                <button className="btn official-btn-gold mt-2">Start Quiz</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuizPage;