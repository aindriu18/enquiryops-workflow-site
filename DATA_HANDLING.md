# EnquiryOps data handling procedure

Owner: Andrew English

Version: 1.0

Approved retention rule: 2 August 2026
Review frequency: every three months and whenever a supplier or workflow changes

This is an internal operating procedure. It supports the website Privacy Notice but does not replace legal advice.

## 1. Data minimisation

The workflow review form must collect only the information needed to prepare for and arrange the review. Do not ask for passwords, access codes, payment information, special category data, information about children or identifiable information about a prospect's customers or employees.

Do not copy questionnaire content into an AI product. If AI processing becomes useful for a later client project, document the purpose, legal basis, supplier, security controls and client instructions before processing any personal data.

## 2. Approved systems

* ChatGPT Sites hosts the public pages and handles form requests under the applicable ChatGPT Sites Data Processing Addendum.
* Proton Mail receives questionnaires and related email.
* Proton Calendar manages appointments.
* Do not create an additional lead spreadsheet or database unless its purpose, access controls, retention and deletion procedure are documented first.

Keep multifactor authentication enabled on the ChatGPT and Proton accounts. Never share the Proton SMTP token. Store it only as a protected Sites secret. Revoke and replace it immediately if exposure is suspected.

## 3. Proton labels and lead status

Use these labels consistently:

* `New enquiry`: questionnaire received and not yet reviewed.
* `Needs booking`: questionnaire received but no matching Proton booking found.
* `Booked`: a matching Proton appointment exists.
* `Client`: a written engagement has been accepted.
* `Closed`: the person declined, was unsuitable or did not proceed.
* `Delete review`: the record is approaching the retention deadline.

Match bookings using the email address and questionnaire reference where available. Proton Calendar is the official appointment record. The customer's booking status selection on the website is a notification only.

## 4. Retention and deletion

### Enquiries that do not become client work

Delete or anonymise the full enquiry record 12 months after the last meaningful contact. This includes the Proton inbox message, sent confirmation, later correspondence, calendar booking, cancellation record and working notes.

An automated delivery receipt or marketing message does not restart the 12 month period. A substantive reply, meeting, requested proposal or active negotiation does.

### Client records

At the end of an engagement, separate records that must be kept for tax, accounting, contract or legal reasons from working material that is no longer needed. Irish Revenue generally requires relevant original tax and accounting records to be kept for six years. Delete duplicates and unnecessary project material earlier.

If information is retained for a legal claim, complaint or regulatory matter, note the reason, decision date, review date and person responsible.

### Website security information

The site uses an IP address temporarily in volatile memory for spam rate limiting. Attempts older than 10 minutes are ignored and removed during cleanup. The IP address is not included in enquiry emails or a lead database.

### Quarterly deletion review

On the first working day of January, April, July and October:

1. Search Proton Mail and Calendar for non client records whose last meaningful contact was more than 12 months ago.
2. Confirm that there is no active proposal, contract, complaint, legal hold or accounting reason to retain them.
3. Delete the inbox, sent mail, calendar and working copies.
4. Empty the relevant trash after checking the deletion set.
5. Record the date, categories reviewed and completion. Do not record unnecessary personal data in the deletion log.

## 5. Privacy rights requests

Treat any clear request to access, correct, delete, restrict, object to or receive a copy of personal data as a privacy rights request. The person does not need to use legal language.

1. Record the date received and calculate the one month response deadline.
2. Acknowledge the request promptly.
3. Verify identity proportionately. Do not request more identity information than needed.
4. Search Proton Mail, sent mail, Proton Calendar and any client working folders.
5. Check whether information about another person must be protected or redacted.
6. Respond securely, in clear language and normally within one month.
7. If a lawful extension is necessary for a complex request, explain the extension and reason within the original month.
8. Record the request, searches, decision, response date and any deletion completed.

## 6. Personal data incidents

An incident includes loss, alteration, unauthorised disclosure, unauthorised access or accidental destruction of personal data.

1. Contain the incident. Revoke tokens, change credentials or disable the affected form where appropriate.
2. Preserve the facts needed to investigate. Do not circulate personal data unnecessarily.
3. Record what happened, when, the data and people affected, likely consequences and containment steps.
4. Assess risk to the people affected without delay.
5. If the incident is likely to create a risk, notify the Data Protection Commission within 72 hours of becoming aware of it where GDPR requires notification.
6. If a high risk is likely, inform affected people without undue delay in clear language.
7. Record the decision even where notification is not required.
8. Correct the cause and document follow up actions.

Data Protection Commission breach guidance: https://www.dataprotection.ie/en/organisations/know-your-obligations/breach-notification

## 7. Supplier and website change control

Before adding analytics, cookies, embedded forms, payment tools, CRM storage, advertising, chat tools or a new booking service:

1. Identify the data collected and whether it is necessary.
2. Identify the controller and processor roles.
3. Review applicable terms, privacy information, security and international transfer safeguards.
4. Set a retention period and deletion method.
5. Update the Privacy Notice before the new processing begins.
6. Obtain cookie consent before any non essential cookie or similar tracking is used where required.

Review the OpenAI Sites subprocessor list and Proton privacy terms at least annually and after a supplier change notice.

## 8. Outstanding business disclosures

Complete these items and update the website as soon as the relevant information is available:

* EnquiryOps business name registration is complete.
* The CRO business name number is added to the Business Information page.
* A complete geographic service address that can be published has been selected and added.
* Revenue and VAT status have been confirmed and the page updated.
* The final legal identity and contact details are consistent across the website, proposals and invoices.
* A browser storage and cookie audit has been completed on the final public configuration. If optional technology is present, prior consent has been implemented and tested.
* A proportionate Irish legal review has been completed.
