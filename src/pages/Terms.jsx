import React from "react";

const Terms = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="w-full bg-white border-b border-slate-200 py-12 flex justify-center">
        <div className="w-[95%] max-w-5xl">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-4">
            Terms & Conditions
            <span className="block relative w-fit mt-2">
              <span className="absolute left-0 h-[3px] w-52 bg-yellow-400" />
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mt-3">
            These Terms govern your access and use of our WorkIndia-clone
            platform, services and features.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="w-full py-12 flex justify-center">
        <div className="w-[95%] max-w-5xl space-y-10 text-slate-700 text-sm sm:text-base leading-relaxed">
          {/* Section 1 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the platform, you agree to comply with these
              Terms. If you do not agree, please discontinue use immediately.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              2. Platform Usage
            </h2>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>You must provide accurate and truthful information.</li>
              <li>No fake job postings or misleading communication.</li>
              <li>No abusive or fraudulent behaviour is allowed.</li>
              <li>We may suspend or terminate accounts violating rules.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              3. Employer Responsibilities
            </h2>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Jobs posted must be genuine and legally compliant.</li>
              <li>No registration fees or deposits can be demanded.</li>
              <li>Employers must respect candidate privacy and safety.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              4. Job Seeker Responsibilities
            </h2>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Provide correct personal and contact details.</li>
              <li>No abusive behaviour towards employers.</li>
              <li>Do not misuse employer contact numbers.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              5. Payments & Purchases
            </h2>
            <p>
              If you purchase job posting plans, you agree to pay applicable
              fees. All payments made are final unless covered under our Refund
              Policy.
            </p>
          </div>

          {/* Section 6 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              6. Liability Limitations
            </h2>
            <p>
              We are not responsible for incorrect job information, candidate
              behaviour, hiring decisions, payment disputes or third-party
              actions.
            </p>
          </div>

          {/* Section 7 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              7. Termination
            </h2>
            <p>
              We reserve the right to suspend or delete accounts violating
              policies or harming users.
            </p>
          </div>

          {/* Section 8 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              8. Changes to These Terms
            </h2>
            <p>
              Terms may be updated periodically. Continued use after changes
              indicates acceptance.
            </p>
          </div>

          {/* Section 9 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              9. Contact Us
            </h2>
            <p>
              For terms-related concerns, email:
              <br />
              <strong>legal@imtcglobalmanpower.com</strong>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Terms;
