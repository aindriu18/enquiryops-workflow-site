const problems = [
  {
    number: "01",
    title: "Work spread everywhere",
    text: "Important context is split across email, ticketing, documents, spreadsheets and business systems."
  },
  {
    number: "02",
    title: "Repetitive administration",
    text: "People copy information, summarise updates and recreate routine replies that could be safely assisted."
  },
  {
    number: "03",
    title: "AI without a workflow",
    text: "Employees try general AI tools, but useful prompts, review rules and business context are inconsistent."
  },
  {
    number: "04",
    title: "No clear view of impact",
    text: "It is difficult to see what has improved, where risk sits or whether new tools are saving useful time."
  }
];

const deliverables = [
  "A practical map of where AI can help and where it should not",
  "Prioritised use cases across email, support, sales and administration",
  "Suitable ready made tools configured around real working practices",
  "Connections between email, ticketing, CRM and other relevant systems",
  "Safe, reviewable AI assistance for drafting, summarising and routine work",
  "Clear ownership, approval rules and safeguards for employees",
  "Team training, operating guidance and measurable handover"
];

const process = [
  ["Review", "Understand the work, systems, friction points and appetite for change."],
  ["Prioritise", "Select useful, achievable AI opportunities with sensible risk controls."],
  ["Configure", "Connect and configure the right tools around the workflow."],
  ["Launch", "Test real scenarios, agree review rules and train the people using them."],
  ["Improve", "Measure adoption and outcomes, then refine what is not working."]
];

const outcomes = [
  ["Faster response", "Measure where assisted drafting and better routing reduce waiting time."],
  ["Less routine admin", "Track repetitive handling, data entry or summarising that has been reduced."],
  ["Consistent follow through", "See whether ownership, next steps and overdue actions are clearer."],
  ["Useful adoption", "Understand which workflows employees actually use and where support is needed."]
];

const faqs = [
  [
    "Do we need to replace our current CRM?",
    "No. CRM is only one possible part of the work. We start with the tools you already use, such as email, ticketing, shared documents, finance software or a CRM. We only recommend a change when there is a clear operational reason."
  ],
  [
    "Which platforms do you work with?",
    "We work with established email, productivity, support, ticketing, CRM and automation platforms. The review is independent of any platform. The right combination depends on your existing systems, workflow, budget and internal capability."
  ],
  [
    "Will AI reply to customers without a person checking?",
    "Only where the risk and use case make sense, and only with agreed controls. A common starting point is AI assisted drafting that an employee reviews before sending."
  ],
  [
    "How disruptive is implementation?",
    "The work is phased around daily operations. We test with realistic enquiries, document the process and train the people who will use it."
  ],
  [
    "Can the Grow Digital Voucher pay for this work?",
    "It may support eligible projects, but eligibility, scope and approval are decided by your Local Enterprise Office. EnquiryOps cannot guarantee funding or approval."
  ],
  [
    "What happens in the free workflow review?",
    "We use your questionnaire responses to focus on the work causing the most friction, the systems involved and the outcome you want. You leave with a practical view of the strongest use case and sensible next steps."
  ]
];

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

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "EnquiryOps",
    url: "https://enquiryops.ie",
    areaServed: { "@type": "Country", name: "Ireland" },
    founder: { "@type": "Person", name: "Andrew English" },
    description:
      "Practical AI assisted workflow implementation for Irish small and medium businesses.",
    serviceType: [
      "AI workflow implementation",
      "Business process automation",
      "Email and customer support workflows",
      "Helpdesk and CRM integration",
      "Employee AI training"
    ]
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <div className="shell nav-wrap">
          <a className="logo" href="#top" aria-label="EnquiryOps home">
            <Mark />
            <span>EnquiryOps</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#process">How it works</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="nav-cta" href="/review">Book a review <ArrowIcon /></a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span /> Practical AI for Irish businesses</p>
              <h1>Put AI to work across the business you <em>already run.</em></h1>
              <p className="lede">
                EnquiryOps helps Irish SMEs improve everyday work across email, customer
                support, ticketing, CRM and internal operations. We create safe, practical
                AI assisted workflows your team can actually run.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="/review">
                  Book a Free Workflow Review <ArrowIcon />
                </a>
                <a className="text-link" href="#services">See how it works <ArrowIcon /></a>
              </div>
              <p className="microcopy">For established Irish businesses with roughly 5 to 30 employees. No AI theatre. Just useful implementation.</p>
            </div>

            <div className="workflow-card" aria-label="Illustration of a connected AI assisted workflow">
              <div className="flow-head">
                <span>Connected workflow</span>
                <span className="live"><i /> Live</span>
              </div>
              <div className="flow-body">
                <div className="source-row">
                  <div><span className="icon">@</span><small>Email</small></div>
                  <div><span className="icon">↗</span><small>Tickets</small></div>
                  <div><span className="icon">◇</span><small>Systems</small></div>
                </div>
                <div className="connector"><span /></div>
                <div className="queue">
                  <div className="queue-title"><Mark /><span><b>AI assisted workspace</b><small>Context, rules and ownership</small></span></div>
                  <span className="badge">Connected</span>
                </div>
                <div className="flow-lines">
                  <div><i className="avatar">01</i><span><b>Email summarised</b><small>Action and owner identified</small></span><strong>Now</strong></div>
                  <div><i className="avatar blue">02</i><span><b>Ticket reply drafted</b><small>Ready for employee review</small></span><strong>2m</strong></div>
                  <div><i className="avatar gold">03</i><span><b>System updated</b><small>Follow up date recorded</small></span><strong>Done</strong></div>
                </div>
                <div className="flow-foot">
                  <span><i /> People stay in control</span>
                  <span>Routine work reduced</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="problem-section">
          <div className="shell">
            <div className="section-intro split-intro">
              <div>
                <p className="eyebrow"><span /> The operational gap</p>
                <h2>AI is only useful when it improves real work.</h2>
              </div>
              <p>
                Adding another tool rarely fixes a fragmented process. The opportunity is to
                connect AI to the systems, decisions and responsibilities your team already has.
              </p>
            </div>
            <div className="problem-grid">
              {problems.map((item) => (
                <article className="problem" key={item.number}>
                  <span className="problem-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="service-section" id="services">
          <div className="shell service-grid">
            <div className="service-copy">
              <p className="eyebrow light"><span /> Core engagement</p>
              <h2>Practical AI<br />Workflow Launch</h2>
              <p>
                A focused engagement that identifies the strongest use case, configures the
                right tools and helps your team put a controlled AI assisted workflow into daily use.
              </p>
              <a className="button button-light" href="/review">Find your first workflow <ArrowIcon /></a>
            </div>
            <div className="service-detail">
              <p className="service-label">Built around four areas of opportunity</p>
              <div className="pillar-grid">
                <div><span>01</span><h3>Email &amp; admin</h3><p>Summarise, draft, extract actions and reduce repetitive handling.</p></div>
                <div><span>02</span><h3>Support &amp; ticketing</h3><p>Improve triage, knowledge access, reply quality and follow up.</p></div>
                <div><span>03</span><h3>Sales &amp; CRM</h3><p>Capture useful context, keep records current and make next steps visible.</p></div>
                <div><span>04</span><h3>Internal operations</h3><p>Help employees find information and complete routine processes consistently.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="deliverables-section">
          <div className="shell deliverables-grid">
            <div>
              <p className="eyebrow"><span /> What you receive</p>
              <h2>A working improvement, not another AI presentation.</h2>
              <p className="section-copy">
                We start with a valuable use case, configure it properly and prepare your
                people to use it safely. The result is something your team can understand,
                measure and improve.
              </p>
            </div>
            <ul className="deliverables">
              {deliverables.map((item) => <li key={item}><span>✓</span>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="process-section" id="process">
          <div className="shell">
            <div className="section-intro centered">
              <p className="eyebrow"><span /> How it works</p>
              <h2>From AI opportunity to a dependable workflow.</h2>
              <p>Five practical steps, with your team involved at each stage.</p>
            </div>
            <ol className="process-list">
              {process.map(([title, text], index) => (
                <li key={title}>
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="outcomes-section">
          <div className="shell outcomes-grid">
            <div className="outcome-copy">
              <p className="eyebrow light"><span /> Measurable outcomes</p>
              <h2>Know whether AI is making work better.</h2>
              <p>
                We establish a sensible baseline and report on operational measures, not
                vague productivity claims. The right measures depend on the workflow and your starting point.
              </p>
            </div>
            <div className="metrics">
              {outcomes.map(([title, text], index) => (
                <article key={title}>
                  <span>0{index + 1}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="voucher-section">
          <div className="shell voucher-card">
            <div className="voucher-mark">€</div>
            <div>
              <p className="eyebrow"><span /> Grow Digital Voucher</p>
              <h2>Your project may be eligible for support.</h2>
              <p>
                The Grow Digital Voucher may support eligible digital projects for qualifying
                businesses. Eligibility, eligible costs and final approval are determined by
                your Local Enterprise Office. EnquiryOps can help you define a clear project
                scope, but cannot guarantee approval or funding.
              </p>
            </div>
            <a className="text-link" href="https://www.localenterprise.ie/" target="_blank" rel="noreferrer">
              Check with your Local Enterprise Office <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="shell about-grid">
            <figure className="portrait">
              <img
                src="/andrew-english.webp"
                alt="Andrew English, founder of EnquiryOps"
                width="900"
                height="1125"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Andrew English<small>Founder, EnquiryOps</small></figcaption>
            </figure>
            <div>
              <p className="eyebrow"><span /> About EnquiryOps</p>
              <h2>Built from experience where customers, systems and teams meet.</h2>
              <p className="about-lede">
                EnquiryOps was founded by Andrew English, a Technical Account Manager based in Dublin
                with experience partnering across product, support and engineering.
              </p>
              <p>
                That background shapes a practical approach: understand the real business
                issue, configure the technology properly, make responsibilities clear and help
                the people using it feel confident. EnquiryOps brings those disciplines to Irish
                businesses that want to benefit from AI without building a large internal
                transformation team.
              </p>
              <a className="text-link" href="https://www.linkedin.com/in/aenglish1" target="_blank" rel="noreferrer">
                View Andrew&apos;s LinkedIn profile <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <div className="shell faq-grid">
            <div>
              <p className="eyebrow"><span /> FAQ</p>
              <h2>Straight answers to common questions.</h2>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => (
                <details key={question} open={index === 0}>
                  <summary>{question}<span aria-hidden="true">+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="shell contact-grid">
            <div>
              <p className="eyebrow light"><span /> Start with a conversation</p>
              <h2>Where could better use of AI make work easier?</h2>
              <p>
                Complete the short questionnaire first, then book a free 30 minute workflow
                review. We will focus on one useful opportunity, the systems involved and a
                sensible next step.
              </p>
              <div className="contact-options">
                <a className="button button-light" href="/review">
                  Start the Questionnaire <ArrowIcon />
                </a>
                <a className="email-link" href="mailto:hello@enquiryops.ie">
                  <span>@</span><small>Email us directly</small><b>hello@enquiryops.ie</b>
                </a>
              </div>
            </div>
            <aside className="review-card">
              <p>Your free review covers</p>
              <ul>
                <li><span>✓</span>The work causing the most friction</li>
                <li><span>✓</span>The systems and information involved</li>
                <li><span>✓</span>Where AI can help safely and usefully</li>
                <li><span>✓</span>A realistic first workflow to test</li>
              </ul>
              <small>No hard sell. No obligation. Just a practical first conversation.</small>
            </aside>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-top">
          <a className="logo footer-logo" href="#top"><Mark /><span>EnquiryOps</span></a>
          <p>Practical AI workflows for everyday business operations.</p>
          <div><a href="#services">Services</a><a href="#process">How it works</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Andrew English. EnquiryOps.</span>
          <div><a href="/privacy">Privacy notice</a><a href="/business-information">Business information</a><a href="/website-terms">Website terms</a></div>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
