import React from "react";
import { CheckCircle2, Info } from "lucide-react";

const plans = [
  {
    name: "30 Days Plan",
    subtitle: "Hire for one role at a time.",
    price: "₹ 2350",
    highlight: false,
    features: [
      "Unlimited Candidate Responses",
      "Valid for 30 days",
      "Keep 1 job active",
      "Unlock 100 candidates from our database",
      "Boost jobs up to 3 times and get more calls",
    ],
  },
  {
    name: "90 Days Plan",
    subtitle: "Hire for one role at a time.",
    price: "₹ 4999",
    highlight: true, // middle card highlighted slightly
    features: [
      "Unlimited Candidate Responses",
      "Valid for 90 days",
      "Keep 1 job active",
      "Unlock 300 candidates from our database",
      "Boost jobs up to 9 times and get more calls",
    ],
  },
  {
    name: "365 Days Plan",
    subtitle: "Best for recurring hiring needs.",
    price: "₹ 11000",
    highlight: false,
    features: [
      "Unlimited Candidate Responses",
      "Valid for 365 days",
      "Keep 1 job active",
      "Unlock 800 candidates from our database",
      "Boost jobs up to 24 times and get more calls",
    ],
  },
];

const Pricing = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#eef2ff] via-[#f5f7ff] to-white">
      {/* Heading */}
      <section className="w-full flex justify-center pt-10 pb-6">
        <div className="w-[95%] max-w-6xl text-center">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900">
            Post unlimited jobs,{" "}
            <span className="text-blue-700">get unlimited calls!</span>
          </h1>
        </div>
      </section>

      {/* Plans */}
      <section className="w-full flex justify-center pb-10">
        <div className="w-[95%] max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {plans.map((plan, idx) => (
            <div
              key={plan.name}
              className={`flex flex-col bg-white rounded-2xl border ${
                plan.highlight
                  ? "border-blue-500 shadow-[0_20px_45px_rgba(37,99,235,0.25)] scale-[1.02]"
                  : "border-slate-200 shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
              } px-6 py-6 sm:py-8 transition`}
            >
              {/* Plan header */}
              <div className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
                  {plan.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">{plan.subtitle}</p>
                <p className="mt-5 text-3xl font-semibold text-slate-900">
                  {plan.price}
                </p>
              </div>

              {/* Button */}
              <button
                type="button"
                className="w-full rounded-md bg-[#3048d5] hover:bg-[#2336a8] text-white font-semibold text-sm py-3 mb-6 cursor-pointer"
              >
                Post a Job
              </button>

              {/* Features */}
              <ul className="flex-1 space-y-3 text-sm text-slate-700">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-[2px] h-4 w-4 text-green-500" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Small info row like screenshot */}
              <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
                <Info className="h-3.5 w-3.5" />
                <span>Plan for one role at a time</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact line under plans */}
      <section className="w-full flex justify-center pb-16">
        <div className="w-[95%] max-w-4xl text-center text-sm sm:text-base text-slate-700">
          <p>
            Not sure what&apos;s the best plan for you?{" "}
            <span className="text-blue-700 font-semibold cursor-pointer">
              Contact us at <span className="underline">08069824660</span>
            </span>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Pricing;
