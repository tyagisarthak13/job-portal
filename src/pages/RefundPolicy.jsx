// src/pages/RefundPolicy.jsx
import React from "react";

const RefundPolicy = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="w-full bg-white py-12 flex justify-center border-b border-slate-100">
        <div className="w-[95%] max-w-5xl">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-4">
            Refund Policy
            <span className="block relative w-fit mt-2">
              <span className="absolute left-0 h-[3px] w-32 bg-yellow-400" />
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 mt-4 max-w-3xl">
            This Refund Policy explains when payments made by employers on our
            platform are refundable, and the process to raise a refund request.
            Please read it carefully before purchasing any plan or service.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="w-full py-12 flex justify-center">
        <div className="w-[95%] max-w-5xl space-y-10 text-sm sm:text-base text-slate-700 leading-relaxed">
          {/* Eligibility */}
          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">
              1. Eligibility for Refunds
            </h2>
            <p className="mb-2">
              Refunds may be considered only under the following situations:
            </p>
            <ul className="list-disc ml-6 space-y-1">
              <li>
                Duplicate payment was made for the same plan due to a technical
                error.
              </li>
              <li>
                Amount was debited from your bank / wallet, but the plan was not
                activated on your employer account.
              </li>
              <li>
                You were charged an incorrect amount that does not match the
                selected plan price.
              </li>
            </ul>
            <p className="mt-3">
              Refunds are <span className="font-semibold">not</span> provided
              for change of mind, low response, wrong job postings or misuse of
              the platform.
            </p>
          </section>

          {/* Non-refundable */}
          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">
              2. Non-Refundable Cases
            </h2>
            <p className="mb-2">
              Payments made for any of the following reasons are strictly
              non-refundable:
            </p>
            <ul className="list-disc ml-6 space-y-1">
              <li>
                Plan fully or partially used to post jobs or download leads.
              </li>
              <li>
                Poor candidate quality or fewer applications than expected. We
                do not guarantee hiring outcome.
              </li>
              <li>
                Account blocked or restricted due to policy violations, fake
                jobs or abusive behaviour.
              </li>
            </ul>
          </section>

          {/* Process */}
          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">
              3. How to Raise a Refund Request
            </h2>
            <p className="mb-2">
              If you believe you are eligible for a refund, please follow these
              steps within <span className="font-semibold">7 days</span> of the
              payment:
            </p>
            <ol className="list-decimal ml-6 space-y-1">
              <li>
                Go to <span className="font-medium">Contact Us</span> or Support
                section in the app / website.
              </li>
              <li>
                Share your registered mobile number, payment reference ID and a
                short description of the issue.
              </li>
              <li>
                Our support team will review your case and respond within 3–5
                working days.
              </li>
            </ol>
            <p className="mt-3">
              Approval of refund is completely at the discretion of the company
              after verifying transaction details and usage.
            </p>
          </section>

          {/* Timelines */}
          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">
              4. Refund Timelines
            </h2>
            <p>
              Once approved, refunds will be processed to the original payment
              method within 7–10 working days. Actual credit time depends on
              your bank / payment provider and is outside our control.
            </p>
          </section>

          {/* Changes */}
          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">
              5. Changes to this Policy
            </h2>
            <p>
              We may update this Refund Policy from time to time. The latest
              version will always be available on this page. Continued use of
              our services after any changes will mean that you accept the
              updated policy.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
};

export default RefundPolicy;
