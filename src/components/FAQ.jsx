import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      question: "How do I create an employer account with WorkIndia?",
      answer:
        "Download the WorkIndia app or visit our website and choose the Employer / Hire option. Enter your mobile number, verify it with OTP, and fill in basic business details to complete your registration.",
    },
    {
      question: "How do I start hiring from WorkIndia?",
      answer:
        "After logging in, click on Post a Job, select the job category, city and salary range, then add role details. Once submitted, your job goes live and candidates matching your requirements can start calling you.",
    },
    {
      question:
        "How does WorkIndia ensure that only candidates matching the job criteria contact me?",
      answer:
        "Our system filters candidates based on your selected job category, location, salary, and experience. Only candidates who match these criteria see your job and are encouraged to contact you.",
    },
    {
      question: "When will I start receiving candidate responses?",
      answer:
        "In most cases, you start receiving calls and applications within a few minutes of posting a job. Response time can vary depending on role, salary and city, but usually begins the same day.",
    },
    {
      question: "What types of payment do you accept?",
      answer:
        "We support multiple payment options including UPI, credit and debit cards, net banking and popular wallets. All payments are processed securely through trusted payment gateways.",
    },
    {
      question: "Do I get a GST invoice for the plan purchased from WorkIndia?",
      answer:
        "Yes, a GST-compliant invoice is generated automatically after every successful payment. You can download it anytime from the Billing or Payments section in your employer dashboard.",
    },
    {
      question: "Can I edit or pause a job once it is posted?",
      answer:
        "Yes, you can edit job details such as title, salary or description, or pause the job if you have already hired. These options are available from the My Jobs section in your account.",
    },
    {
      question: "Is there any support available if I face issues?",
      answer:
        "Our support team is available through chat, email and phone. You can reach out directly from the app or website, and we will help you with posting jobs, payments or any other queries.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full bg-white py-16">
      {/* LEFT-ALIGNED CONTAINER */}
      <div className="w-[95%] max-w-5xl ml-20 pl-0">
        {/* Heading */}
        <h2 className="text-4xl font-semibold text-slate-900 mb-10 text-left">
          Frequently Asked Questions (Employer)
          <span className="block relative w-fit mt-1">
            <span className="absolute left-0 h-[3px] w-36 bg-yellow-400"></span>
          </span>
        </h2>

        {/* FAQ List */}
        <div className="border-t border-slate-300 w-full">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="border-b border-slate-300 w-full">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center gap-3 py-5 text-left"
                >
                  <ChevronDown
                    className={`h-5 w-5 text-slate-600 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                  <span className="text-lg font-medium text-[#2347A2]">
                    {item.question}
                  </span>
                </button>

                {isOpen && (
                  <div className="pl-8 pr-3 pb-5">
                    <p className="text-[16px] leading-relaxed text-slate-700">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
