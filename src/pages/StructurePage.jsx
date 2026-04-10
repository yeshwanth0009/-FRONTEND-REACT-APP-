function StructurePage() {
  return (
    <div className="container mt-5">
      <div className="official-card">
        <h2 className="section-heading">Government Structure</h2>

        <div className="row mt-4">
          <div className="col-md-6 mb-4">
            <div className="info-tile">
              <h4>Union Government</h4>
              <p>
                The Union Government includes the President, Prime Minister,
                Council of Ministers, and Parliament.
              </p>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="info-tile">
              <h4>Parliament</h4>
              <p>
                Parliament consists of the President, Lok Sabha, and Rajya Sabha.
                It makes laws and controls national finances.
              </p>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="info-tile">
              <h4>Federal Structure</h4>
              <p>
                Powers are divided between Union and States through Union List,
                State List, and Concurrent List.
              </p>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="info-tile">
              <h4>President and Prime Minister</h4>
              <p>
                The President is the constitutional head, while the Prime Minister
                is the real executive head of the government.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StructurePage;