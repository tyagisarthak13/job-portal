import React from "react";

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="w-full bg-white border-b border-slate-200 py-12 flex justify-center">
        <div className="w-[95%] max-w-5xl">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-4">
            Privacy Policy
            <span className="block relative w-fit mt-2">
              <span className="absolute left-0 h-[3px] w-40 bg-yellow-400" />
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mt-3">
            This Privacy Policy explains how we collect, use, and safeguard your
            information when you use our WorkIndia-clone platform.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="w-full flex justify-center py-12">
        <div className="w-[95%] max-w-5xl space-y-10 text-slate-700 text-sm sm:text-base leading-relaxed">
          {/* Section 1 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              1. Information We Collect
            </h2>
            <p>
              We collect information when you register, post a job, apply for
              jobs, or interact with features on the platform. This may include:
            </p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Name, email address, phone number</li>
              <li>Job preferences, city, and profile details</li>
              <li>Employer business information</li>
              <li>Device details, IP address, and usage analytics</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              2. How We Use Your Information
            </h2>
            <p>We use the collected data for purposes such as:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Creating and managing your account</li>
              <li>Matching job seekers with employers</li>
              <li>Improving platform functionality</li>
              <li>Preventing fraud and ensuring safety</li>
              <li>Customer support and communication</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              3. Sharing of Information
            </h2>
            <p>
              We do not sell your personal data. Information is only shared:
            </p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>With employers when you apply for jobs</li>
              <li>With job seekers when employers post jobs</li>
              <li>With legal authorities when required by law</li>
              <li>With service providers assisting our operations</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              4. Data Security
            </h2>
            <p>
              We use industry-standard security measures to protect your
              information. While we strive to secure data, no method is 100%
              secure.
            </p>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              5. Your Rights
            </h2>
            <p>You can request:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Correction of inaccurate data</li>
              <li>Deletion of your account</li>
              <li>Details of data we store about you</li>
            </ul>
          </div>

          {/* Section 6 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              6. Updates to This Policy
            </h2>
            <p>
              We may modify this Privacy Policy from time to time. Updates will
              be posted on this page.
            </p>
          </div>

          {/* Section 7 */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              7. Contact Us
            </h2>
            <p>
              For privacy-related queries, reach out at:
              <br />
              <strong>privacy@imtcglobalmanpower.com</strong>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
