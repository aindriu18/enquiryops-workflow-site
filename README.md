# EnquiryOps website

EnquiryOps is a responsive lead generation website for an Irish technology consultancy. It presents practical AI and workflow implementation services for small and medium sized businesses.

This is a private prelaunch implementation prepared for portfolio review. It contains the working public booking integration, but no production credentials, customer submissions or private account data.

The project treats the website as an operational workflow rather than a static brochure. A visitor completes a structured discovery questionnaire, receives a reference and confirmation email, moves into a live Proton Calendar booking flow, and can report whether they booked or plan to return later. The owner receives a consistent, actionable enquiry without maintaining a separate lead database.

## Main features

* Responsive, accessible marketing pages built with Next.js and React
* Guided workflow review questionnaire with detailed validation
* Proton Calendar booking handoff
* Server side questionnaire delivery through Proton Mail SMTP
* Privacy notice, website terms and business information pages
* Static metadata, sitemap, robots file and social sharing image
* Lightweight design with no analytics, advertising scripts or stock photography

## Architecture

* `app` contains the Next.js pages, accessible questionnaire and legal information.
* `scripts/package-site.mjs` turns the static Next.js export into a compact production package.
* `scripts/site-handler-template.mjs` serves the pages and implements the form endpoints at the hosting edge.
* Proton SMTP credentials are injected at runtime through protected environment settings.
* Proton Calendar remains the authoritative booking system, while the website maintains a clear two step customer journey.

The form handler performs server side validation, input length limits, same origin checks, a honeypot check, rate limiting and email header sanitisation. It returns specific customer facing errors and sends both an internal lead notification and a confirmation to the person submitting the questionnaire.

## Proton integration

The interview version intentionally includes the live Proton Calendar booking page so the complete customer journey can be reviewed. Proton booking pages are public sharing endpoints. Visitors can see offered time slots and create an appointment, but they cannot see the details of existing calendar events.

Questionnaire answers are delivered using Proton Mail SMTP. The SMTP token is never included in the client application or repository. It is read only by the server handler from a protected hosting secret.

This approach keeps the initial workflow deliberately small:

1. The website collects only the information needed for the workflow review.
2. Proton Mail holds the questionnaire and follow up conversation.
3. Proton Calendar holds the appointment record.
4. No additional CRM, analytics service or customer database is introduced before it is needed.

## Run locally

Requirements:

* Node.js 20 or later
* npm

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

The public pages and questionnaire interface work locally. Live questionnaire email delivery depends on the production hosting handler and the protected environment settings listed in `.env.example`.

## Production configuration

The project uses protected environment settings for Proton SMTP delivery. Never commit a real SMTP token. `.env.example` documents the required variable names using safe placeholder values.

Run a production build with:

```bash
npm run build
```

The build process creates the static export and packages the hosting handler in `dist`.

## Private interview demonstration

`wrangler.jsonc` defines a separate Cloudflare Worker named `enquiryops-interview-demo`. It uses the generated `dist/server/index.js` package and does not attach the Worker to `enquiryops.ie`.

The interview configuration enables two safeguards:

* `FORM_PREVIEW_MODE` validates the questionnaire and demonstrates the complete interface without emailing or storing the answers.
* `INTERVIEW_DEMO_MODE` adds an interview notice, sends crawler blocking headers and serves a `robots.txt` file that disallows indexing.
* A shared password gate protects every page, asset and form endpoint with a signed, secure browser session.

The password and session signing key are stored as the Cloudflare secrets `INTERVIEW_ACCESS_PASSWORD` and `INTERVIEW_SESSION_SECRET`. They must never be added to `wrangler.jsonc` or committed to the repository. A successful sign in creates an HTTP only, secure cookie that expires after seven days. Reviewers can lock the preview from the notice at the top of each page.

No Proton SMTP credentials are required for the interview deployment. Anyone who has the shared password can open the demonstration, so the password should be sent separately from the preview link and changed after the review process.

## Data handling

The website does not include a lead database. Questionnaire submissions are sent to the configured Proton Mail account. `DATA_HANDLING.md` documents the intended minimisation, access, retention and deletion procedures.

The production booking page is included by design. Production credentials, customer submissions and private account data are not included in the repository.
