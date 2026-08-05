import { LegalFooter, LegalHeader } from "./legal-components";

export const metadata = {
  title: "Page Not Found | EnquiryOps",
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <>
      <LegalHeader />
      <main className="not-found-main">
        <section className="shell not-found-card">
          <p className="eyebrow"><span /> Page not found</p>
          <h1>That page is not available.</h1>
          <p>The address may be incorrect or the page may have moved.</p>
          <a className="button button-primary" href="/">Return to the EnquiryOps website</a>
        </section>
      </main>
      <LegalFooter />
    </>
  );
}
