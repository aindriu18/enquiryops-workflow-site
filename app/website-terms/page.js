import { LegalFooter, LegalHeader } from "../legal-components";

export const metadata = {
  title: "Website Terms | EnquiryOps",
  description: "Terms that apply when using the EnquiryOps website and workflow review booking process.",
  alternates: { canonical: "/website-terms" }
};

export default function WebsiteTermsPage() {
  return (
    <>
      <a className="skip-link" href="#legal-content">Skip to website terms</a>
      <LegalHeader />
      <main className="legal-main" id="legal-content">
        <article className="shell legal-layout">
          <header className="legal-title">
            <p className="eyebrow"><span /> Terms of use</p>
            <h1>Website Terms</h1>
            <p>These terms apply when you browse this website, submit the questionnaire or book a free workflow review.</p>
            <small>Version 1.0. Last updated 2 August 2026.</small>
          </header>

          <div className="legal-copy">
            <section>
              <h2>1. About these terms</h2>
              <p>
                This website is operated by Andrew English, the person responsible for EnquiryOps.
                By using the website, you agree to these terms. If you do not agree, do not submit
                information through the website.
              </p>
              <p>
                These terms govern website use only. Paid services will be governed by a separate
                written proposal or client agreement accepted by both parties.
              </p>
            </section>

            <section>
              <h2>2. General information, not professional advice</h2>
              <p>
                Website content is general information about technology implementation and business
                workflows. It is not legal, tax, accounting, employment, cyber security or funding
                advice. Obtain appropriately qualified advice where a decision depends on those areas.
              </p>
            </section>

            <section>
              <h2>3. Questionnaire and free review</h2>
              <p>
                Submitting a questionnaire or booking a review does not create a client relationship,
                require EnquiryOps to accept work or commit either party to a paid engagement. The free
                review is an initial discussion based on the information available at the time.
              </p>
              <p>
                You are responsible for ensuring that information you submit is accurate enough for the
                discussion and that you are permitted to provide it. Do not submit confidential access
                credentials or personal information about customers, employees or other people.
              </p>
            </section>

            <section>
              <h2>4. No guarantees</h2>
              <p>
                EnquiryOps does not guarantee that a particular tool, AI feature, integration, grant,
                voucher, saving or business outcome will be available or suitable. AI generated output
                can be incomplete or incorrect and should be reviewed according to the risk of the task.
              </p>
              <p>
                Grow Digital Voucher eligibility, eligible costs and approval are decided by the relevant
                Local Enterprise Office. EnquiryOps cannot approve or guarantee funding.
              </p>
            </section>

            <section>
              <h2>5. Acceptable use</h2>
              <p>You must not use this website to:</p>
              <ul>
                <li>break the law or infringe another person&apos;s rights;</li>
                <li>submit malicious code, false enquiries or excessive automated requests;</li>
                <li>attempt to bypass security, access controls or rate limits;</li>
                <li>interfere with the website or its service providers; or</li>
                <li>submit information you are not authorised to disclose.</li>
              </ul>
            </section>

            <section>
              <h2>6. Intellectual property</h2>
              <p>
                Unless stated otherwise, the website design, branding and original text belong to
                Andrew English. You may view and print pages for your own internal business use. You
                may not reproduce, sell or publish substantial parts of the website without written
                permission. Rights belonging to third parties remain with their owners.
              </p>
            </section>

            <section>
              <h2>7. External services and links</h2>
              <p>
                The website links to Proton Calendar, LinkedIn, Local Enterprise Office websites and
                other external services. Their availability, content, security and terms are controlled
                by their respective operators. A link does not amount to an endorsement of every claim
                or service on the external website.
              </p>
            </section>

            <section>
              <h2>8. Availability and liability</h2>
              <p>
                Reasonable care is taken to keep the website accurate, secure and available, but
                uninterrupted or error free operation cannot be promised. To the fullest extent allowed
                by law, Andrew English is not responsible for indirect or consequential loss arising only
                from use of, or inability to use, this general information website.
              </p>
              <p>
                Nothing in these terms excludes or limits liability that cannot lawfully be excluded,
                including liability for fraud, fraudulent misrepresentation, or death or personal injury
                caused by negligence. Statutory rights that apply to you are not affected.
              </p>
            </section>

            <section>
              <h2>9. Privacy</h2>
              <p>
                Personal data is handled as described in the <a href="/privacy">Privacy Notice</a>.
                Business and contact details are set out on the
                {" "}<a href="/business-information">Business Information</a> page.
              </p>
            </section>

            <section>
              <h2>10. Changes and governing law</h2>
              <p>
                These terms may be updated when the website or business changes. The version and date
                above identify the current terms. Irish law governs these terms and the courts of Ireland
                have jurisdiction, subject to any mandatory rights that apply in another jurisdiction.
              </p>
            </section>

            <section>
              <h2>11. Contact</h2>
              <p>
                Questions about these terms can be sent to
                {" "}<a href="mailto:hello@enquiryops.ie?subject=Website%20terms">hello@enquiryops.ie</a>.
              </p>
            </section>
          </div>
        </article>
      </main>
      <LegalFooter />
    </>
  );
}
