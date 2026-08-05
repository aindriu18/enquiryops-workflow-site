export const metadata = {
  title: "Book a Free Workflow Review | EnquiryOps",
  description: "Complete the short EnquiryOps questionnaire, then choose a time for a free 30 minute workflow review.",
  robots: { index: false, follow: false }
};

const bookingUrl = "https://calendar.proton.me/bookings#zO-eoLPnHDcSS9XI_OxA4KyvxiCjCnW7X_6qn4-yiyk=";

const formScript = String.raw`
(() => {
  const form = document.querySelector("#workflow-review-form");
  const success = document.querySelector("#questionnaire-success");
  const status = document.querySelector("#form-status");
  const errorSummary = document.querySelector("#form-error-summary");
  const errorSummaryTitle = document.querySelector("#form-error-summary-title");
  const errorList = document.querySelector("#form-error-list");
  const submitButton = document.querySelector("#questionnaire-submit");
  const reference = document.querySelector("#lead-reference");
  const deliveryNote = document.querySelector("#delivery-note");
  const questionnaireStep = document.querySelector("#questionnaire-step");
  const bookingStep = document.querySelector("#booking-step");
  const meetingStep = document.querySelector("#meeting-step");
  const bookingLink = document.querySelector("#open-proton-booking");
  const returnPanel = document.querySelector("#booking-return-panel");
  const bookingStatus = document.querySelector("#booking-status");
  const bookingOutcome = document.querySelector("#booking-outcome");
  const outcomeTitle = document.querySelector("#booking-outcome-title");
  const outcomeMessage = document.querySelector("#booking-outcome-message");
  const bookingChoices = document.querySelectorAll("[data-booking-choice]");
  let submittedLead = null;
  let isPreview = false;

  if (!form || !success || !status || !submitButton || !errorSummary || !errorSummaryTitle || !errorList) return;

  const requiredFields = ["name", "email", "business", "teamSize", "friction"];

  function fieldError(name) {
    const field = form.elements.namedItem(name);
    if (!field) return "";

    if (name === "name" && !String(field.value || "").trim()) return "Enter your name.";
    if (name === "email") {
      const value = String(field.value || "").trim();
      if (!value) return "Enter your work email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid work email address, such as name@business.ie.";
    }
    if (name === "business" && !String(field.value || "").trim()) return "Enter your business name.";
    if (name === "teamSize" && !String(field.value || "").trim()) return "Select your approximate team size.";
    if (name === "friction" && !String(field.value || "").trim()) return "Tell us which work currently causes the most friction.";
    return "";
  }

  function clearFieldError(name) {
    const field = form.elements.namedItem(name);
    const message = document.querySelector('[data-error-for="' + name + '"]');
    if (field) field.removeAttribute("aria-invalid");
    if (message) {
      message.textContent = "";
      message.hidden = true;
    }
  }

  function showValidationErrors(errors) {
    requiredFields.forEach(clearFieldError);
    errorList.replaceChildren();

    for (const [name, message] of Object.entries(errors)) {
      const field = form.elements.namedItem(name);
      const fieldMessage = document.querySelector('[data-error-for="' + name + '"]');
      if (field) field.setAttribute("aria-invalid", "true");
      if (fieldMessage) {
        fieldMessage.textContent = message;
        fieldMessage.hidden = false;
      }

      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + (field?.id || "workflow-review-form");
      link.textContent = message;
      link.addEventListener("click", (event) => {
        event.preventDefault();
        field?.focus();
        field?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      item.append(link);
      errorList.append(item);
    }

    const count = Object.keys(errors).length;
    errorSummaryTitle.textContent = count === 1
      ? "There is 1 item to correct before the form can be sent."
      : "There are " + count + " items to correct before the form can be sent.";
    errorSummary.hidden = false;
    status.textContent = "The questionnaire has not been sent. Correct the information listed above and select Continue to Booking again.";
    status.className = "form-status is-error";
    errorSummary.focus();
    errorSummary.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  requiredFields.forEach((name) => {
    const field = form.elements.namedItem(name);
    if (!field) return;
    const eventName = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input";
    field.addEventListener(eventName, () => {
      if (!fieldError(name)) clearFieldError(name);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const errors = {};
    requiredFields.forEach((name) => {
      const message = fieldError(name);
      if (message) errors[name] = message;
    });
    if (Object.keys(errors).length) {
      showValidationErrors(errors);
      return;
    }

    requiredFields.forEach(clearFieldError);
    errorSummary.hidden = true;
    status.textContent = "";

    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    status.textContent = "Sending your answers securely...";
    status.className = "form-status is-sending";

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new URLSearchParams(new FormData(form)),
        headers: { Accept: "application/json" },
        signal: controller.signal
      });

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error("The website returned an unexpected response. Your questionnaire has not been confirmed as sent. Please wait a moment and try again.");
      }
      if (!response.ok || !result.ok) throw new Error(result.message || "Your answers could not be sent.");

      const submittedData = new FormData(form);
      submittedLead = {
        reference: result.reference || "",
        name: String(submittedData.get("name") || ""),
        email: String(submittedData.get("email") || ""),
        business: String(submittedData.get("business") || "")
      };
      isPreview = Boolean(result.preview);
      form.hidden = true;
      success.hidden = false;
      if (reference && result.reference) reference.textContent = result.reference;
      if (deliveryNote && result.preview) {
        deliveryNote.textContent = "Private preview only. Your test answers were not emailed or stored. You can continue to Proton Calendar to check the rest of the journey.";
        deliveryNote.classList.add("preview-note");
      }
      if (questionnaireStep && bookingStep) {
        questionnaireStep.classList.remove("is-current");
        questionnaireStep.classList.add("is-complete");
        questionnaireStep.removeAttribute("aria-current");
        bookingStep.classList.add("is-current");
        bookingStep.setAttribute("aria-current", "step");
      }
      success.focus();
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (error) {
      if (error.name === "AbortError") {
        status.textContent = "The website did not confirm your submission within 20 seconds. Check your internet connection and look for the EnquiryOps confirmation email. If no email arrives within two minutes, select Continue to Booking again or email hello@enquiryops.ie.";
      } else if (error instanceof TypeError) {
        status.textContent = "The website could not connect to the form service. Check your internet connection, then select Continue to Booking again. If the problem continues, email hello@enquiryops.ie.";
      } else {
        status.textContent = error.message || "Your questionnaire was not confirmed as sent. Please try again or email hello@enquiryops.ie.";
      }
      status.className = "form-status is-error";
      status.focus();
      status.scrollIntoView({ behavior: "smooth", block: "center" });
    } finally {
      window.clearTimeout(timeout);
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
    }
  });

  if (bookingLink && returnPanel) {
    bookingLink.addEventListener("click", () => {
      returnPanel.hidden = false;
      bookingLink.setAttribute("aria-expanded", "true");
    });
  }

  bookingChoices.forEach((button) => {
    button.addEventListener("click", async () => {
      if (!submittedLead || !bookingStatus || !bookingOutcome || !outcomeTitle || !outcomeMessage) return;

      const choice = button.dataset.bookingChoice;
      bookingChoices.forEach((item) => {
        item.disabled = true;
      });
      bookingStatus.textContent = isPreview ? "Updating the preview..." : "Letting EnquiryOps know...";
      bookingStatus.className = "form-status is-sending";

      try {
        const response = await fetch("/api/booking-status", {
          method: "POST",
          body: new URLSearchParams({ ...submittedLead, status: choice }),
          headers: { Accept: "application/json" }
        });
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error(result.message || "Your update could not be sent.");

        returnPanel.hidden = true;
        bookingOutcome.hidden = false;
        bookingStatus.textContent = "";

        if (choice === "booked") {
          outcomeTitle.textContent = "Thanks. You are ready for the review.";
          outcomeMessage.textContent = result.preview
            ? "Preview complete. No booking update was emailed or stored."
            : "You have let EnquiryOps know that you booked. Your Proton confirmation email remains the official confirmation of your appointment.";
          if (bookingStep && meetingStep) {
            bookingStep.classList.remove("is-current");
            bookingStep.classList.add("is-complete");
            bookingStep.removeAttribute("aria-current");
            meetingStep.classList.add("is-current");
            meetingStep.setAttribute("aria-current", "step");
          }
        } else {
          outcomeTitle.textContent = "No problem. Book when you are ready.";
          outcomeMessage.textContent = result.preview
            ? "Preview complete. In the live flow, EnquiryOps would be told that you plan to book later."
            : "EnquiryOps has been notified. Your questionnaire confirmation email contains the Proton booking link, so you can return when it suits you.";
        }

        bookingOutcome.focus();
        bookingOutcome.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (error) {
        bookingStatus.textContent = error.message || "Your update could not be sent. Please email hello@enquiryops.ie.";
        bookingStatus.className = "form-status is-error";
        bookingStatus.focus();
        bookingChoices.forEach((item) => {
          item.disabled = false;
        });
      }
    });
  });
})();`;

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

export default function ReviewPage() {
  return (
    <>
      <a className="skip-link" href="#review-form">Skip to questionnaire</a>
      <header className="review-header">
        <div className="shell review-nav">
          <a className="logo" href="/" aria-label="EnquiryOps home"><Mark /><span>EnquiryOps</span></a>
          <a className="back-link" href="/">Back to the website</a>
        </div>
      </header>

      <main className="review-main" id="review-form">
        <aside className="form-preview-banner" data-preview-mode="off" role="status">
          <b>Private preview</b>
          <span>Test answers are not emailed or stored. The live form is not active yet.</span>
        </aside>

        <section className="questionnaire-section review-page-section">
          <div className="shell questionnaire-grid">
            <div className="questionnaire-intro">
              <p className="eyebrow"><span /> Free workflow review</p>
              <h1>Tell us where work is getting stuck.</h1>
              <p>
                This short questionnaire helps us prepare for a useful first conversation.
                Approximate answers are perfectly fine.
              </p>
              <div className="questionnaire-points">
                <span><b>5 minutes</b><small>Designed to be concise</small></span>
                <span><b>7 questions</b><small>Focused on work, not technology</small></span>
                <span><b>Private</b><small>Used only to prepare for your review</small></span>
              </div>
            </div>

            <div className="questionnaire-workflow">
              <ol className="booking-journey" aria-label="Booking steps">
                <li className="is-current" id="questionnaire-step" aria-current="step"><span>1</span><b>Questionnaire</b><small>Tell us what matters</small></li>
                <li id="booking-step"><span>2</span><b>Choose a time</b><small>Book through Proton</small></li>
                <li id="meeting-step"><span>3</span><b>Meet</b><small>A focused 30 minute review</small></li>
              </ol>

              <form className="review-form" id="workflow-review-form" action="/api/workflow-review" method="post" acceptCharset="UTF-8" noValidate>
                <div className="honeypot" aria-hidden="true">
                  <label>Leave this field empty<input name="website" type="text" tabIndex="-1" autoComplete="off" /></label>
                </div>

                <section className="form-error-summary" id="form-error-summary" hidden tabIndex="-1" role="alert" aria-labelledby="form-error-summary-title">
                  <h2 id="form-error-summary-title">Please check the questionnaire.</h2>
                  <ul id="form-error-list" />
                </section>

                <div className="form-row">
                  <label>Your name<input id="review-name" name="name" type="text" autoComplete="name" maxLength="100" aria-describedby="review-name-error" required /><span className="field-error" id="review-name-error" data-error-for="name" hidden /></label>
                  <label>Work email<input id="review-email" name="email" type="email" autoComplete="email" maxLength="180" aria-describedby="review-email-error" required /><span className="field-error" id="review-email-error" data-error-for="email" hidden /></label>
                </div>
                <div className="form-row">
                  <label>Business name<input id="review-business" name="business" type="text" autoComplete="organization" maxLength="140" aria-describedby="review-business-error" required /><span className="field-error" id="review-business-error" data-error-for="business" hidden /></label>
                  <label>
                    Approximate team size
                    <select id="review-team-size" name="teamSize" defaultValue="" aria-describedby="review-team-size-error" required>
                      <option value="" disabled>Select one</option>
                      <option>1 to 4</option>
                      <option>5 to 10</option>
                      <option>11 to 20</option>
                      <option>21 to 30</option>
                      <option>31+</option>
                    </select>
                    <span className="field-error" id="review-team-size-error" data-error-for="teamSize" hidden />
                  </label>
                </div>

                <fieldset>
                  <legend>Where would you most like AI or better workflows to help?</legend>
                  <div className="choice-grid">
                    <label><input type="checkbox" name="opportunity" value="Email and administration" /> Email &amp; administration</label>
                    <label><input type="checkbox" name="opportunity" value="Customer support and ticketing" /> Support &amp; ticketing</label>
                    <label><input type="checkbox" name="opportunity" value="Sales and CRM" /> Sales &amp; CRM</label>
                    <label><input type="checkbox" name="opportunity" value="Internal knowledge" /> Internal knowledge</label>
                    <label><input type="checkbox" name="opportunity" value="Reporting and handovers" /> Reporting &amp; handovers</label>
                    <label><input type="checkbox" name="opportunity" value="Not sure yet" /> Not sure yet</label>
                  </div>
                </fieldset>

                <label>
                  Which systems are involved?
                  <textarea name="systems" rows="3" maxLength="1200" placeholder="For example: Microsoft 365, Gmail, Zendesk, HubSpot or spreadsheets" />
                </label>
                <label>
                  What work currently causes the most friction?
                  <textarea id="review-friction" name="friction" rows="4" maxLength="1800" aria-describedby="review-friction-error" required placeholder="A short example is more useful than a polished answer." />
                  <span className="field-error" id="review-friction-error" data-error-for="friction" hidden />
                </label>
                <label>
                  What would a useful improvement look like?
                  <textarea name="improvement" rows="3" maxLength="1200" placeholder="For example: faster replies, fewer handovers or less data entry" />
                </label>
                <label>
                  How is your team using AI today?
                  <select name="aiUse" defaultValue="">
                    <option value="">Select one</option>
                    <option>Not using it yet</option>
                    <option>Informal individual use</option>
                    <option>A few agreed use cases</option>
                    <option>Already part of several workflows</option>
                    <option>Not sure</option>
                  </select>
                </label>

                <p className="form-privacy form-privacy-notice">
                  By submitting this form, you ask EnquiryOps to use the information provided to
                  respond to your enquiry, prepare for the review and arrange the appointment.
                  This is not consent to unrelated marketing. Read the <a href="/privacy" target="_blank">Privacy Notice</a>.
                  Please do not include passwords, access codes, sensitive information or
                  identifiable information about customers or employees.
                </p>

                <div className="form-submit">
                  <button className="button button-primary" id="questionnaire-submit" type="submit">Continue to Booking <ArrowIcon /></button>
                  <small>This page will change to Step two once your answers have been accepted. You will then choose a time through Proton Calendar.</small>
                </div>
                <p className="form-status" id="form-status" role="status" aria-live="polite" tabIndex="-1" />
              </form>

              <section className="questionnaire-success" id="questionnaire-success" hidden tabIndex="-1" aria-labelledby="success-title">
                <div className="success-mark" aria-hidden="true">✓</div>
                <p className="eyebrow"><span /> Step one complete</p>
                <h2 id="success-title">Now choose a time for your review.</h2>
                <p id="delivery-note">Your answers have been sent to EnquiryOps. Please use the same email address when booking so everything stays together.</p>
                <div className="booking-launch">
                  <a className="button button-primary" id="open-proton-booking" href={bookingUrl} target="_blank" rel="noreferrer" aria-expanded="false" aria-controls="booking-return-panel">Choose a Time in Proton Calendar <ArrowIcon /></a>
                  <small>Proton Calendar opens in a new tab. Keep this EnquiryOps page open so you can return here afterwards.</small>
                </div>

                <section className="booking-return-panel" id="booking-return-panel" hidden aria-labelledby="booking-return-title">
                  <p className="eyebrow"><span /> Back from Proton?</p>
                  <h3 id="booking-return-title">Tell us what happened.</h3>
                  <p>Proton does not automatically tell this website whether you completed a booking. Choose the option that applies so EnquiryOps knows what to expect.</p>
                  <div className="booking-choice-actions">
                    <button className="button button-primary" type="button" data-booking-choice="booked">I Have Booked <ArrowIcon /></button>
                    <button className="button button-secondary" type="button" data-booking-choice="later">I Will Book Later</button>
                  </div>
                  <p className="form-status" id="booking-status" role="status" aria-live="polite" tabIndex="-1" />
                </section>

                <section className="booking-outcome" id="booking-outcome" hidden tabIndex="-1" aria-labelledby="booking-outcome-title">
                  <div className="success-mark" aria-hidden="true">✓</div>
                  <h3 id="booking-outcome-title" />
                  <p id="booking-outcome-message" />
                  <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Open Proton Calendar again <ArrowIcon /></a>
                </section>
                <div className="success-details">
                  <span>Reference <b id="lead-reference">Pending</b></span>
                  <span>No suitable time? <a href="mailto:hello@enquiryops.ie">Email hello@enquiryops.ie</a></span>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>

      <footer className="review-footer">
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Andrew English. EnquiryOps.</span>
          <div><a href="/privacy">Privacy notice</a><a href="/business-information">Business information</a><a href="/website-terms">Website terms</a></div>
        </div>
      </footer>
      <script dangerouslySetInnerHTML={{ __html: formScript }} />
    </>
  );
}
