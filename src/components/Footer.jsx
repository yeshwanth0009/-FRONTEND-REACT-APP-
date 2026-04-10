function Footer() {
  return (
    <footer className="ministry-footer">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-3 text-center text-md-start mb-3 mb-md-0">
            <img src="/emblem.png" alt="Government Emblem" className="footer-emblem" />
          </div>

          <div className="col-md-6 text-center">
            <div className="footer-brand">SAMVIDHAN CONNECT</div>
            <p className="footer-text mb-1">Constitution Awareness Demo Portal</p>
            <p className="footer-text mb-1">
              Promoting understanding of the Indian Constitution through education,
              participation, and guided learning.
            </p>
            <p className="footer-text footer-links">
              About Portal | Privacy Policy | Terms of Service | Contact
            </p>
          </div>

          <div className="col-md-3 text-center text-md-end mt-3 mt-md-0">
            <p className="footer-text mb-1">Official Style Demo Interface</p>
            <p className="footer-text mb-0">© 2026 Samvidhan Connect</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;