import { LegalFooter, LegalHeader } from "../legal-components";

export const metadata = {
  title: "Business Information | EnquiryOps",
  description: "Legal and contact information for the EnquiryOps website and business.",
  alternates: { canonical: "/business-information" }
};

export default function BusinessInformationPage() {
  return (
    <>
      <a className="skip-link" href="#legal-content">Skip to business information</a>
      <LegalHeader />
      <main className="legal-main" id="legal-content">
        <article className="shell legal-layout">
          <header className="legal-title">
            <p className="eyebrow"><span /> Legal and contact details</p>
            <h1>Business Information</h1>
            <p>Information about the person responsible for this website and the EnquiryOps service.</p>
            <small>Last reviewed 2 August 2026.</small>
          </header>

          <div className="legal-copy">
            <section>
              <h2>Service provider</h2>
              <dl className="business-details">
                <div><dt>Legal person</dt><dd>Andrew English</dd></div>
                <div><dt>Business name</dt><dd>EnquiryOps, CRO registration pending</dd></div>
                <div><dt>Legal form</dt><dd>Sole trader</dd></div>
                <div><dt>CRO business name number</dt><dd>Registration pending</dd></div>
                <div><dt>Business location</dt><dd>Portmarnock, Dublin, Ireland</dd></div>
                <div><dt>Geographic service address</dt><dd>Pending update</dd></div>
                <div><dt>Email</dt><dd><a href="mailto:hello@enquiryops.ie">hello@enquiryops.ie</a></dd></div>
                <div><dt>Website</dt><dd><a href="https://enquiryops.ie">enquiryops.ie</a></dd></div>
              </dl>
            </section>

            <section>
              <h2>Services</h2>
              <p>
                EnquiryOps plans and implements practical AI assisted workflows for Irish
                businesses, including work involving email, customer support, ticketing, CRM,
                internal operations, automation, employee guidance and measurement.
              </p>
              <p>
                Website information is general. The exact scope, deliverables, responsibilities,
                fees and service terms for paid work will be stated in a written proposal or client
                agreement.
              </p>
            </section>

            <section>
              <h2>Contact and complaints</h2>
              <p>
                General, service and privacy enquiries can be sent to
                {" "}<a href="mailto:hello@enquiryops.ie">hello@enquiryops.ie</a>. Please include
                enough information to identify the matter. EnquiryOps will acknowledge a formal
                complaint and aim to provide a substantive response within 10 working days.
              </p>
              <p>
                Data protection concerns can also be raised with the Irish Data Protection
                Commission. See the <a href="/privacy">Privacy Notice</a> for details.
              </p>
            </section>

            <section>
              <h2>Commercial communications</h2>
              <p>
                EnquiryOps will not treat a questionnaire or booking as permission for unrelated
                marketing. You can ask not to receive optional commercial communications at any
                time by replying to the message or emailing the address above.
              </p>
            </section>

            <section>
              <h2>Pending information</h2>
              <p>
                The CRO business name number and complete geographic service address will be
                added when they become available. Enquiries can be sent to the published email
                address in the meantime.
              </p>
            </section>
          </div>
        </article>
      </main>
      <LegalFooter />
    </>
  );
}
