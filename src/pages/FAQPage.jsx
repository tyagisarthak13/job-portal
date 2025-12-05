import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const employerFaqs = [
  {
    q: "How do I create an employer account?",
    a: "Download our app or visit our website. Choose the Employer option, verify your mobile number with OTP, and fill in company details to complete registration.",
  },
  {
    q: "How do I post a job?",
    a: "Login → Click Post a Job → Select category → Add role details → Publish. Candidates matching your filters can immediately call or apply.",
  },
  {
    q: "When will I receive candidate calls?",
    a: "Usually within minutes! Response time depends on job type, salary, and location but most employers start getting calls the same day.",
  },
  {
    q: "Can I edit or pause a job?",
    a: "Yes, you can edit job title, salary, description, or pause the job from the My Jobs section.",
  },
  {
    q: "Do you provide GST invoices?",
    a: "Yes, a GST invoice is auto-generated after every successful payment. You can download it anytime from the Billing section.",
  },
  {
    q: "How do I filter candidates effectively?",
    a: "Use filters such as experience, expected salary, location radius, language, and shift preference to see only the most suitable profiles.",
  },
  {
    q: "Can I repost my previous jobs?",
    a: "Yes. Any closed or paused job can be reposted with a single click from the My Jobs section, without entering all details again.",
  },
  {
    q: "What happens when I boost a job?",
    a: "Boosted jobs get higher visibility in searches and are shown at the top to relevant candidates, which increases the number of calls and applications.",
  },
  {
    q: "How can I contact customer support?",
    a: "You can reach our support team through in-app chat, email, or phone. Go to the Help or Support section in your employer dashboard for details.",
  },
  {
    q: "How many candidate calls can I receive?",
    a: "There is no fixed limit on candidate calls. As long as your job is active and visible, candidates can continue to contact you.",
  },
  {
    q: "Can I hide my phone number from candidates?",
    a: "On selected plans, we offer number masking where calls are connected through our system so that your direct number is not exposed.",
  },
  {
    q: "What if I don’t find suitable candidates?",
    a: "You can boost your job for more visibility, edit the job details to widen criteria, or use candidate database unlocks included in your plan.",
  },
  {
    q: "Will I get candidates from nearby areas?",
    a: "Yes. Our system prioritizes candidates who are close to your job location based on pin code and distance, especially for hyperlocal roles.",
  },
  {
    q: "Will candidates get notified when I post a new job?",
    a: "Yes, matching candidates receive alerts and notifications, which increases the chances of receiving quick responses.",
  },
  {
    q: "Can multiple team members use the same employer account?",
    a: "You can share login access internally, but for security we recommend maintaining limited users and changing passwords periodically.",
  },
];

const candidateFaqs = [
  {
    q: "How do I search for jobs?",
    a: "Go to Search Jobs → Enter job role or category → Apply filters like salary, location, and experience → Browse matching jobs.",
  },
  {
    q: "Is applying for jobs free?",
    a: "Yes! Finding and applying for jobs on our platform is completely free for candidates.",
  },
  {
    q: "How do I contact an employer?",
    a: "If you match the job requirements, you will see a Call Employer button or an Apply option on the job page.",
  },
  {
    q: "How can I get more relevant jobs?",
    a: "Update your profile with accurate skills, job preferences, salary expectations, and experience.",
  },
  {
    q: "Are the jobs genuine?",
    a: "We continuously monitor postings and verify employers. If you find suspicious activity, report it immediately.",
  },
  {
    q: "How do I update my profile?",
    a: "Go to My Profile in the app or website and update your personal details, education, experience, skills, and job preferences.",
  },
  {
    q: "Why can’t I call some employers?",
    a: "For certain jobs, only candidates who match specific criteria like experience, location, or language can see the Call option. Make sure your profile is updated.",
  },
  {
    q: "How do I track the jobs I applied to?",
    a: "You can see all the jobs you have applied for under the My Applications or Applied Jobs section.",
  },
  {
    q: "How can I avoid job scams?",
    a: "Never pay money for job interviews, training, or offer letters. Always verify the company and report any suspicious behaviour through the Report Job option.",
  },
  {
    q: "Can I find work-from-home or part-time jobs?",
    a: "Yes. Use filters like Work From Home, Part-time, Night Shift, or Flexible Hours while searching for jobs.",
  },
  {
    q: "Why am I not getting calls from employers?",
    a: "Apply to jobs that closely match your skills and experience, keep your profile up-to-date, and check that your phone number is correct and active.",
  },
  {
    q: "Can I upload my resume?",
    a: "Yes, you can upload your resume in the profile section. A detailed resume increases your chances of getting shortlisted.",
  },
  {
    q: "Do I need to pay any fees to get a job?",
    a: "No. Our platform does not charge job seekers any placement or registration fees. Be cautious if someone asks you for money.",
  },
  {
    q: "How do I change my preferred job location?",
    a: "Go to your profile preferences and update your city, area, or pin code to see jobs from that location.",
  },
  {
    q: "Can I use the app in my local language?",
    a: "We support multiple Indian languages in the app. You can change the language from the settings section if available for your region.",
  },
];

const FAQPage = () => {
  const [activeTab, setActiveTab] = useState("employer"); // employer | candidate
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (i) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  const faqs = activeTab === "employer" ? employerFaqs : candidateFaqs;

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#eef2ff] to-white py-16">
      <div className="w-[95%] max-w-5xl mx-auto">
        {/* Page Heading */}
        <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 text-center mb-8">
          Frequently Asked Questions
        </h1>

        {/* Tabs */}
        <div className="flex justify-center gap-4 sm:gap-6 mb-10">
          <button
            onClick={() => {
              setActiveTab("employer");
              setOpenIndex(null);
            }}
            className={`px-5 py-2 rounded-full font-medium text-sm sm:text-base transition cursor-pointer
              ${
                activeTab === "employer"
                  ? "bg-blue-700 text-white shadow-md"
                  : "bg-white text-slate-700 border"
              }`}
          >
            Employer
          </button>

          <button
            onClick={() => {
              setActiveTab("candidate");
              setOpenIndex(null);
            }}
            className={`px-5 py-2 rounded-full font-medium text-sm sm:text-base transition cursor-pointer
              ${
                activeTab === "candidate"
                  ? "bg-blue-700 text-white shadow-md"
                  : "bg-white text-slate-700 border"
              }`}
          >
            Candidate
          </button>
        </div>

        {/* FAQ List */}
        <div className="border-t border-slate-300 rounded-lg bg-white shadow-md">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={i} className="border-b border-slate-200">
                <button
                  className="w-full px-5 py-4 flex justify-between items-center text-left cursor-pointer"
                  onClick={() => handleToggle(i)}
                >
                  <span className="text-slate-900 font-medium sm:text-lg">
                    {faq.q}
                  </span>

                  <ChevronDown
                    className={`h-5 w-5 text-slate-700 transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {open && (
                  <div className="px-6 pb-4 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                    {faq.a}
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

export default FAQPage;
