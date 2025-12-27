"use client";
import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function Home() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);

  // This effect simulates the progress bar movement
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSubmitting) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress((prev) => (prev < 90 ? prev + 10 : prev)); // Stop at 90% until server responds
      }, 200);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isSubmitting]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("");

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setProgress(100); // Complete the bar
        confetti({ particleCount: 1000, spread: 400, origin: { y: 0.6 } });
        setStatus("✅ Success! Your inquiry has been sent.");
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error("Server Error");
      }
    } catch (err) {
      setStatus("❌ Failed to send. Please check your network.");
    } finally {
      // Small delay so the user sees the 100% completion
      setTimeout(() => setIsSubmitting(false), 500);
    }
  };
  return (
    <main style={{ backgroundColor: '#2C2C43' }}>
      {/* Hero Section */}
      <section className="py-5 text-center container" style={{ backgroundColor: '#2C2C43' }}>
        <div className="py-5">
          <h1 className="display-4 fw-bold mb-4 text-white">DJ | Freelance NetSuite Developer</h1>
          <p className="lead mx-auto mb-5" style={{ maxWidth: '800px', color: 'var(--text-muted)' }}>
            Hi, I'm DJ, an experienced NetSuite Developer providing freelance NetSuite services. I help businesses optimize and customize their ERP processes so NetSuite aligns perfectly with their operational needs.
          </p>

          <div className="d-flex justify-content-center gap-3 mb-5 flex-wrap" style={{ color: '#008cff' }}>
            <span className="badge badge-accent rounded-pill px-4 py-3" style={{ color: '#008cff' }}>Script Fixes</span>
            <span className="badge badge-accent rounded-pill px-4 py-3" style={{ color: '#008cff' }}>SuiteScript 2.0/2.1</span>
            <span className="badge badge-accent rounded-pill px-4 py-3" style={{ color: '#008cff' }}>Custom Workflows</span>
            <span className="badge badge-accent rounded-pill px-4 py-3" style={{ color: '#008cff' }}>Advanced PDF Templates</span>
          </div>

          <a href="#contact" className="btn btn-accent btn-lg" style={{ backgroundColor: '#008cff', color: '#F4F4F9' }}>LET'S GET STARTED</a>
        </div>
      </section>



      {/* Services Section */}
      {/* Services Section */}
      <section
        id="about"
        className="py-5"
        style={{
          backgroundColor: '#1d1d2cff',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          margin: '0'
        }}
      >
        <div className="container py-4">
          <h2 className="text-center fw-bold mb-5 text-white">Instant Support & Long-Term Scalability</h2>
          <p className="text-center mb-5 mx-auto text-white" style={{ maxWidth: '900px' }}>
            I offer rapid, precise solutions for immediate issues, alongside strategic development for future-proof scalability. I believe in writing clean, documented code that makes your NetSuite investment truly efficient.
          </p>
          <div className="row g-4 text-start">
            {/* Card 1 */}
            <div className="col-md-4">
              <div className="custom-card p-5 h-100">
                <h4 className="fw-bold mb-4 text-white">Rapid Issue Resolution</h4>
                <p className="mb-0 text-white">
                  Script Debug & Resolution: Quickly diagnose and fix failing SuiteScripts (Client scrpt, Userevent script, Scheduled Script, Map-reduce script, etc) to minimize operational downtime.
                </p>
                <hr style={{ color: 'grey' }} />
                <p className="mb-0 text-white">
                  Advance PDF Templates: Rapidly design, code, and deploy complex, pixel-perfect financial and operational documents.</p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="col-md-4">
              <div className="custom-card p-5 h-100">
                <h4 className="fw-bold mb-4 text-white">Custom Automation</h4>
                <p className="mb-0 text-white">
                  Developing robust SuiteScript solutions to automate complex commission calculations, inventory management cycles, and financial reporting.
                </p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="col-md-4">
              <div className="custom-card p-5 h-100">
                <h4 className="fw-bold mb-4 text-white">Advanced PDF Templates</h4>
                <p className="mb-0 text-white">
                  Proficient in handling Advanced PDF templates. Expert in creating complex, picture-perfect, and accurate transaction documents across all transaction types.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Pricing Section */}
      <section id="pricing" className="py-5 container">
        <h2 className="text-center fw-bold mb-5 text-white">Transparent Pricing & Quick Wins</h2>
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="custom-card p-5 text-center" style={{ backgroundColor: '#1d1d2cff' }}>
              <h5 className="fw-bold mb-4 text-white">Quick Fixes & Small Tasks</h5>
              <h2 className="display-3 fw-bold mb-2" style={{ color: '#008cff' }}>$25 USD</h2>
              <p className="mb-5 text-white">Starting rate for small, well-defined development or debugging tasks. Get instant support without the large commitment.</p>
              <a href="#contact" className="btn btn-accent w-100" style={{ backgroundColor: '#008cff', color: '#F4F4F9' }}>START A QUICK TASK</a>

            </div>
          </div>
        </div>
        <p className="text-center small mt-4 mb-0" style={{ color: 'var(--text-muted)' }}>*Larger projects are quoted individually based on scope and complexity.</p>
      </section>



      {/* Unified Skills & Contact Area */}
      <section
        style={{
          backgroundColor: '#1d1d2cff',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          margin: '0'
        }}
      >
        <div className="container py-5">

          {/* 1. Skills Section */}
          <div id="skills" className="pb-5">
            <h2 className="text-center fw-bold mb-5 text-white">The Technical Stack That Delivers Results</h2>
            <div className="row g-4 text-start">
              <div className="col-md-4">
                <div className="custom-card p-5 h-100">
                  <h4 className="fw-bold mb-4 text-white">NetSuite Core</h4>
                  <ul className="ps-3 mb-0 text-white" style={{ listStyleType: 'square' }}>
                    <li className="mb-2">SuiteScript 2.x (Advanced)</li>
                    <li className="mb-2">SuiteCloud Development Framework (SDF)</li>
                    <li className="mb-2">Custom Forms & SuiteFlow</li>
                    <li className="mb-0">Advanced saved searches & SQL</li>
                  </ul>
                </div>
              </div>
              <div className="col-md-4">
                <div className="custom-card p-5 h-100">
                  <h4 className="fw-bold mb-4 text-white">Integration & API</h4>
                  <ul className="ps-3 mb-0 text-white" style={{ listStyleType: 'square' }}>
                    <li className="mb-2">RESTlets / SuiteTalk API</li>
                    <li className="mb-2">Custom API Development</li>
                    <li className="mb-2">Deep integration with external systems</li>
                    <li className="mb-0">OAuth 2.0 / Token-based Auth</li>
                  </ul>
                </div>
              </div>
              <div className="col-md-4">
                <div className="custom-card p-5 h-100">
                  <h4 className="fw-bold mb-4 text-white">Functional Expertise</h4>
                  <ul className="ps-3 mb-0 text-white" style={{ listStyleType: 'square' }}>
                    <li className="mb-2">ERP/Financials (GL, AR/AP)</li>
                    <li className="mb-2">Inventory & WMS</li>
                    <li className="mb-2">Billing & Subscription Management</li>
                    <li className="mb-0">SuiteCommerce Advanced (SCA)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Small visual divider between Skills and Contact within the same color block */}
          <div className="py-4"><hr className="opacity-10" /></div>

          {/* 2. Book & Contact Section */}
          <div id="contact" className="py-5">
            <h2 className="text-center fw-bold mb-4 text-white">Book Consultation & Send Detailed Inquiry</h2>
            <p className="text-center mb-5 mx-auto text-white" style={{ maxWidth: '800px' }}>
              Choose the approach that fits your needs: instant booking for immediate consultation, or use the form for complex, detailed project requirements.
            </p>


            <div className="row g-5 text-start">
              {/* Calendly Column */}
              <div className="col-lg-6">
                <div className="custom-card p-4 h-100">
                  <h5 className="mb-4 text-white">🗓️ Option 1: Book Time Now (Instant)</h5>
                  <p className="text-center mb-5 mx-auto" style={{ maxWidth: '800px', color: 'var(--text-muted)' }}>
                    Select a time directly on my calendar. This is the fastest way to start the conversation!
                  </p>
                  <div className="bg-white rounded overflow-hidden" style={{ height: '600px' }}>
                    <iframe
                      src="https://calendly.com/djay-netsuitedev/30min?hide_event_type_details=1&hide_gdpr_banner=1"
                      width="100%"
                      height="100%"
                      frameBorder="0"
                    ></iframe>
                  </div>
                </div>
              </div>


              {/* Form Column */}
              <div className="col-lg-6">
                <div className="custom-card p-4 h-100">
                  <h5 className="mb-4 text-white">📩 Option 2: Send Detailed Inquiry</h5>
                  <p className="text-center mb-5 mx-auto " style={{ maxWidth: '800px', color: 'var(--text-muted)' }}>
                    Use this form to send complex or technical requirements to my email for a detailed quote.
                  </p>
                  <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                    {/* PROGRESS BAR SECTION */}
                    {isSubmitting && (
                      <div className="progress mb-3" style={{ height: '8px', backgroundColor: '#2d2d3f' }}>
                        <div
                          className="progress-bar progress-bar-striped progress-bar-animated bg-primary"
                          role="progressbar"
                          style={{ width: `${progress}%`, transition: 'width 0.3s ease' }}
                        ></div>
                      </div>
                    )}
                    <div className="mb-2">
                      <label className="form-label small fw-bold text-white">YOUR NAME</label>
                      <input type="text" name="name" className="form-control dark-input py-3" placeholder="Full Name" required />
                    </div>
                    <div className="mb-2">
                      <label className="form-label small fw-bold text-white">YOUR EMAIL</label>
                      <input type="email" name="email" className="form-control dark-input py-3" placeholder="email@company.com" required />
                    </div>
                    <div className="mb-2">
                      <label className="form-label small fw-bold text-white">PROJECT PRIORITY</label>
                      <select name="priority" className="form-select dark-input py-3">
                        <option value="High">Critical(Immediate/Downtime Issue)</option>
                        <option value="Medium">Medium(Needed within 1-2 weeks)</option>
                        <option value="Normal">Normal(Discovery/Future Project)</option>
                      </select>
                    </div>
                    <div className="mb-4">
                      <label className="form-label small fw-bold text-white">PROJECT DETAILS</label>
                      <textarea name="message" className="form-control dark-input" rows={5} placeholder="Describe the subject in detail..." required></textarea>
                    </div>


                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`btn w-100 py-3 fw-bold transition-all ${isSubmitting ? 'btn btn-primary-custom' : 'btn-primary-custom'}`}
                      style={{ transition: '0.3s', backgroundColor: '#008cff', color: '#F4F4F9' }}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          SENDING...
                        </>
                      ) : (
                        "SEND PROJECT DETAILS"
                      )}
                    </button>

                    {status && (
                      <div className={`mt-3 text-center p-2 rounded fw-bold text-white ${status.includes('✅') ? 'bg-success' : 'bg-danger'}`}>
                        {status}
                      </div>
                    )}
                  </form>

                </div>

              </div>
              {/* Smart Direct Contact Footer */}
              <div className="text-center">
                <p className="small mb-0 text-white">
                  Prefer a direct line? You can reach me at{" "}
                  <a
                    href="mailto:djay.netsuitedev@gmail.com"
                    className="text-white text-decoration-none fw-bold mx-1 contact-link"
                  >
                    djay.netsuitedev@gmail.com
                  </a>{" "}
                  or via WhatsApp at{" "}
                  <a
                    href="https://wa.me/1234567890"
                    className="text-white text-decoration-none fw-bold mx-1 contact-link"
                  >
                    +1 (234) 567-890
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}