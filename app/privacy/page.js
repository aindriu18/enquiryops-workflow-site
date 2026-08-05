import { LegalFooter, LegalHeader } from "../legal-components";

export const metadata = {
  title: "Privacy Notice | EnquiryOps",
  description: "How EnquiryOps collects, uses, protects and retains personal data.",
  alternates: { canonical: "/privacy" }
};

export default function PrivacyPage() {
  return (
    <>
      <a className="skip-link" href="#legal-content">Skip to privacy notice</a>
      <LegalHeader />
      <main className="legal-main" id="legal-content">
        <article className="shell legal-layout">
          <header className="legal-title">
            <p className="eyebrow"><span /> Privacy and data protection</p>
            <h1>Privacy Notice</h1>
            <p>
              This notice explains how Andrew English, the person responsible for EnquiryOps,
              handles personal data when you visit this website, make an enquiry or book a
              workflow review.
            </p>
            <small>Version 1.0. Last updated 2 August 2026.</small>
          </header>

          <nav className="legal-contents" aria-label="Privacy notice contents">
            <strong>On this page</strong>
            <a href="#controller">Who is responsible</a>
            <a href="#collection">Information collected</a>
            <a href="#purposes">Purposes and legal bases</a>
            <a href="#sharing">Service providers and transfers</a>
            <a href="#retention">Retention</a>
            <a href="#rights">Your rights</a>
            <a href="#security">Security</a>
          </nav>

          <div className="legal-copy">
            <section id="controller">
              <h2>1. Who is responsible for your information</h2>
              <p>
                The data controller is Andrew English. EnquiryOps is the name used for this
                website and the sole trader business.
              </p>
              <dl className="business-details">
                <div><dt>Controller</dt><dd>Andrew English</dd></div>
                <div><dt>Business location</dt><dd>Portmarnock, Dublin, Ireland</dd></div>
                <div><dt>Privacy contact</dt><dd><a href="mailto:hello@enquiryops.ie?subject=Privacy%20request">hello@enquiryops.ie</a></dd></div>
              </dl>
              <p>
                A complete geographic service address will be added to the Business Information
                page when it becomes available. Privacy requests can be made by email now.
              </p>
            </section>

            <section id="collection">
              <h2>2. Information collected</h2>
              <h3>Website visits</h3>
              <p>
                The hosting service processes technical information needed to deliver and secure
                the website. This can include your IP address, browser and device information,
                requested pages, dates, times and security events. ChatGPT Sites also records
                basic traffic measurements, including page views and unique visitors.
              </p>

              <h3>Workflow review questionnaire</h3>
              <p>
                If you submit the questionnaire, EnquiryOps collects your name, work email
                address, business name, approximate team size and your description of the work,
                systems and improvements relevant to the review. Optional answers include areas
                of opportunity and your current use of AI.
              </p>
              <p>
                Do not submit passwords, access codes, health information, financial account
                details, information about children or identifiable information about your
                customers or employees.
              </p>

              <h3>Booking and correspondence</h3>
              <p>
                Proton Calendar processes the name, email address, appointment time and booking
                information you provide on its booking page. If you email EnquiryOps, the message,
                attachments and related delivery information are processed through Proton Mail.
              </p>

              <h3>Information received indirectly</h3>
              <p>
                EnquiryOps may receive an appointment confirmation from Proton Calendar or a
                business introduction from someone who reasonably believes you would welcome it.
                If the information is not needed, it will be deleted.
              </p>
            </section>

            <section id="purposes">
              <h2>3. Why information is used</h2>
              <div className="legal-table-wrap">
                <table>
                  <thead><tr><th>Purpose</th><th>Legal basis</th></tr></thead>
                  <tbody>
                    <tr>
                      <td>Respond to your enquiry, prepare for a review and discuss a possible engagement.</td>
                      <td>Steps you request before a possible contract. Legitimate interests also apply when dealing with a business representative.</td>
                    </tr>
                    <tr>
                      <td>Arrange, confirm, change or cancel an appointment.</td>
                      <td>Steps you request before a possible contract and the legitimate interest in managing appointments.</td>
                    </tr>
                    <tr>
                      <td>Deliver, secure and troubleshoot the website, prevent spam and maintain basic traffic measurements.</td>
                      <td>Legitimate interests in operating a secure and reliable business website.</td>
                    </tr>
                    <tr>
                      <td>Manage a client engagement and provide agreed services.</td>
                      <td>Performance of a contract and steps requested before entering a contract.</td>
                    </tr>
                    <tr>
                      <td>Keep invoices, tax records and other records required by law.</td>
                      <td>Compliance with a legal obligation.</td>
                    </tr>
                    <tr>
                      <td>Establish, exercise or defend a legal claim.</td>
                      <td>Legitimate interests in protecting legal rights.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                EnquiryOps does not use questionnaire submission as consent for marketing.
                Separate permission will be requested before sending optional marketing messages
                where consent is required.
              </p>
              <h3>Required and optional information</h3>
              <p>
                Fields marked as required are needed to identify the enquiry, understand the basic
                business context and respond. You are not legally required to provide them, but
                EnquiryOps cannot arrange the review through the form without them. Other fields are
                optional. You can instead make a more limited enquiry by email.
              </p>
              <h3>No automated decisions</h3>
              <p>
                The website does not make a decision with legal or similarly significant effects
                about you. Questionnaire answers are reviewed by a person.
              </p>
            </section>

            <section id="sharing">
              <h2>4. Who receives the information</h2>
              <p>Information is limited to Andrew English and the service providers needed to operate the website and appointment process:</p>
              <ul>
                <li><strong>OpenAI Ireland Limited</strong>, which provides ChatGPT Sites hosting and processes hosted data as a processor under the applicable <a href="https://openai.com/policies/chatgpt-sites-data-processing-addendum/" target="_blank" rel="noreferrer">ChatGPT Sites Data Processing Addendum</a>.</li>
                <li><strong>Proton AG</strong>, based in Switzerland, which provides Proton Mail and Proton Calendar under its <a href="https://proton.me/legal/privacy" target="_blank" rel="noreferrer">privacy terms</a>.</li>
                <li>Professional advisers or public authorities where disclosure is necessary and lawful.</li>
              </ul>
              <p>
                EnquiryOps does not sell personal data. Questionnaire answers are not automatically
                sent to an AI model and are not used to train an EnquiryOps AI system.
              </p>

              <h3>International processing</h3>
              <p>
                ChatGPT Sites does not currently offer a data residency selection. Under the
                applicable Sites Data Processing Addendum, OpenAI Ireland Limited uses European
                Commission adequacy decisions or Standard Contractual Clauses where hosted data
                is transferred outside the European Economic Area or Switzerland. Proton operates
                from Switzerland and has an EU representative in Luxembourg.
              </p>
              <p>
                You can ask for further information about the safeguards relevant to your data by
                emailing the privacy contact above.
              </p>

              <h3>External links</h3>
              <p>
                Proton Calendar, LinkedIn and Local Enterprise Office pages have their own privacy
                notices. Their processing begins when you choose to open those services.
              </p>
            </section>

            <section id="cookies">
              <h2>5. Cookies and similar technology</h2>
              <p>
                EnquiryOps has not added advertising cookies, behavioural tracking or a separate
                analytics product. The public site audit observed Cloudflare&apos;s <code>__cf_bm</code>{" "}
                cookie, which supports bot detection and website security. Cloudflare states that
                this cookie is generated separately for each protected site and expires after 30
                minutes of inactivity. ChatGPT Sites also records basic traffic measurements.
              </p>
              <p>
                If the hosting service or a later feature places or reads an optional cookie or
                similar identifier, the site will request consent before it is used where the law
                requires it.
              </p>
            </section>

            <section id="retention">
              <h2>6. How long information is kept</h2>
              <ul>
                <li>Enquiries and appointment records that do not become client work are deleted or anonymised 12 months after the last meaningful contact.</li>
                <li>Temporary IP based rate limit information is held in volatile server memory, is ignored after 10 minutes and is not added to an enquiry record.</li>
                <li>Client and project information is reviewed at the end of the engagement and deleted when it is no longer needed.</li>
                <li>Invoices, tax records and related accounting documents are normally retained for six years where Irish law requires this.</li>
                <li>Information needed for an active dispute, legal claim or regulatory matter may be retained until that matter and the relevant limitation period have ended.</li>
                <li>Hosting and security logs are retained according to the applicable provider terms and are not used by EnquiryOps to build individual marketing profiles.</li>
              </ul>
              <p>
                The retention review applies to the Proton inbox, sent mail, calendar records and
                any working files created for the enquiry.
              </p>
            </section>

            <section id="rights">
              <h2>7. Your data protection rights</h2>
              <p>
                Depending on the circumstances, you can ask for access to your personal data,
                correction, deletion, restriction, objection or a portable copy. You can also
                withdraw consent where a specific activity is based on consent. Withdrawal does
                not affect earlier lawful processing.
              </p>
              <p>
                Send a request to <a href="mailto:hello@enquiryops.ie?subject=Privacy%20request">hello@enquiryops.ie</a>.
                Enough information may be requested to confirm your identity. A response will be
                provided without undue delay and normally within one month.
              </p>
              <p>
                You can complain to the Irish Data Protection Commission at
                {" "}<a href="https://www.dataprotection.ie/" target="_blank" rel="noreferrer">dataprotection.ie</a>.
                EnquiryOps would appreciate the opportunity to address your concern first, but
                this does not limit your right to contact the Commission.
              </p>
            </section>

            <section id="security">
              <h2>8. Security and data minimisation</h2>
              <p>
                EnquiryOps uses access controls, multifactor authentication, encrypted connections,
                a protected email delivery credential, input limits, origin checks, spam controls
                and restricted access to reduce risk. No internet service can promise absolute
                security. Suspected incidents are assessed, documented and reported where the law
                requires it.
              </p>
              <p>
                This website is intended for business users aged 18 or over. It is not designed to
                collect information from children.
              </p>
            </section>

            <section id="changes">
              <h2>9. Changes to this notice</h2>
              <p>
                This notice will be reviewed when the business registration is completed, a public
                address is selected, a service provider changes or the way information is used
                changes materially. The version and update date at the top will be changed when the
                notice is revised.
              </p>
            </section>
          </div>
        </article>
      </main>
      <LegalFooter />
    </>
  );
}
