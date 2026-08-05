export function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

export function LegalHeader() {
  return (
    <header className="review-header legal-header">
      <div className="shell review-nav">
        <a className="logo" href="/" aria-label="EnquiryOps home">
          <Mark />
          <span>EnquiryOps</span>
        </a>
        <a className="back-link" href="/">Back to the website</a>
      </div>
    </header>
  );
}

export function LegalFooter() {
  return (
    <footer>
      <div className="shell footer-bottom legal-footer">
        <span>© {new Date().getFullYear()} Andrew English. EnquiryOps.</span>
        <div>
          <a href="/privacy">Privacy notice</a>
          <a href="/business-information">Business information</a>
          <a href="/website-terms">Website terms</a>
        </div>
      </div>
    </footer>
  );
}
