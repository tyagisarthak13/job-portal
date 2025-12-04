import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  HelpCircle,
} from "lucide-react";

const Contact = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="w-full bg-white border-b border-slate-100 py-12 flex justify-center">
        <div className="w-[95%] max-w-6xl">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-4">
            Contact Us
            <span className="block relative w-fit mt-2">
              <span className="absolute left-0 h-[3px] w-28 bg-yellow-400" />
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mt-4">
            Have questions about hiring, plans or account support? Reach out to
            us using the details below or send us a message through the form —
            we usually respond within a few working hours.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="w-full py-12 flex justify-center">
        <div className="w-[95%] max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Contact details & support info */}
          <div className="space-y-6">
            {/* Cards: phone / email / address / hours */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
              <ContactRow
                icon={<Phone className="h-5 w-5 text-blue-700" />}
                title="Employer Support"
                lines={["+91-XXXXXXXXXX", "Mon–Sat, 9:00 AM – 7:00 PM"]}
              />
              <ContactRow
                icon={<MessageCircle className="h-5 w-5 text-blue-700" />}
                title="Chat Support"
                lines={[
                  "Available inside the app",
                  "Response in a few minutes",
                ]}
              />
              <ContactRow
                icon={<Mail className="h-5 w-5 text-blue-700" />}
                title="Email"
                lines={["support@workindia-clone.com"]}
              />
              <ContactRow
                icon={<MapPin className="h-5 w-5 text-blue-700" />}
                title="Office"
                lines={["WorkIndia Clone HQ", "Somewhere in India"]}
              />
              <ContactRow
                icon={<Clock className="h-5 w-5 text-blue-700" />}
                title="Working Hours"
                lines={["Monday to Saturday", "9:00 AM – 7:00 PM"]}
              />
            </div>

            {/* Help text */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex gap-3">
              <div className="h-9 w-9 rounded-full bg-blue-50 flex items-center justify-center">
                <HelpCircle className="h-5 w-5 text-blue-700" />
              </div>
              <div className="text-sm text-slate-600">
                <p className="font-semibold text-slate-900 mb-1">
                  For urgent hiring help
                </p>
                <p>
                  If you are facing issues with job posting, payments or
                  candidate responses, mention your registered mobile number in
                  the message so we can quickly locate your account.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">
              Send us a message
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Share your query and our team will get back to you as soon as
              possible.
            </p>

            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                // later: integrate with backend / API
                console.log("Contact form submitted");
              }}
            >
              {/* Name */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  placeholder="Enter your name"
                />
              </div>

              {/* Email / Phone in 2 columns on large screens */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                    placeholder="Enter your mobile number"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Subject
                </label>
                <select
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 cursor-pointer"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Choose a topic
                  </option>
                  <option value="hiring">Issue with hiring / candidates</option>
                  <option value="payments">Payment / invoice query</option>
                  <option value="account">Account / login issue</option>
                  <option value="feedback">Feedback / suggestion</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none resize-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  placeholder="Describe your issue or query with as many details as possible."
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white cursor-pointer shadow-sm"
                >
                  Submit Query
                </button>
              </div>

              <p className="text-[11px] text-slate-500 mt-1">
                By submitting this form, you agree to be contacted on your
                mobile number or email regarding your query.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

const ContactRow = ({ icon, title, lines }) => (
  <div className="flex gap-3">
    <div className="h-9 w-9 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
      {icon}
    </div>
    <div className="text-sm text-slate-700">
      <p className="font-semibold text-slate-900">{title}</p>
      {lines.map((line, idx) => (
        <p key={idx} className="text-xs text-slate-500">
          {line}
        </p>
      ))}
    </div>
  </div>
);

export default Contact;
