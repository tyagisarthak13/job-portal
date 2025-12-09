import React, { useState } from "react";
import { CheckCircle2, Info } from "lucide-react";

const plans = [
  {
    name: "30 Days Plan",
    subtitle: "Hire for one role at a time.",
    priceInINR: 2350,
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
    priceInINR: 4999,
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
    priceInINR: 11000,
    features: [
      "Unlimited Candidate Responses",
      "Valid for 365 days",
      "Keep 1 job active",
      "Unlock 800 candidates from our database",
      "Boost jobs up to 24 times and get more calls",
    ],
  },
];

// Display currencies
const currencyOptions = [
  { code: "INR", label: "INR (₹)" },
  { code: "USD", label: "USD ($)" },
  { code: "EUR", label: "EUR (€)" },
];

// Static conversion rates from INR (you can later fetch these from an API)
const conversionRates = {
  INR: 1,
  USD: 0.012, // 1 INR = 0.012 USD (approx)
  EUR: 0.011, // 1 INR = 0.011 EUR (approx)
};

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState(1); // 90 days default
  const [currency, setCurrency] = useState("INR");

  const formatPrice = (priceInINR) => {
    const rate = conversionRates[currency] || 1;
    const converted = priceInINR * rate;

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0, // remove decimals, set to 2 if you want 2 decimals
    }).format(converted);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#eef2ff] via-[#f5f7ff] to-white">
      {/* Heading */}
      <section className="w-full flex justify-center pt-10 pb-4">
        <div className="w-[95%] max-w-6xl text-center flex flex-col gap-3">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900">
            Post unlimited jobs,{" "}
            <span className="text-blue-700">get unlimited calls!</span>
          </h1>

          {/* Currency selector */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 text-sm">
              <span className="text-slate-600">Currency:</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="border border-slate-300 rounded-md px-2 py-1 text-sm bg-white 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {currencyOptions.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="w-full flex justify-center pb-10">
        <div className="w-[95%] max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {plans.map((plan, idx) => {
            const isActive = selectedPlan === idx;

            return (
              <div
                key={plan.name}
                onClick={() => setSelectedPlan(idx)}
                className={`
                  flex flex-col bg-white rounded-2xl border cursor-pointer
                  transition transform
                  ${
                    isActive
                      ? "border-blue-500 shadow-[0_20px_45px_rgba(37,99,235,0.25)] scale-[1.02]"
                      : "border-slate-200 shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
                  }
                `}
              >
                <div className="px-6 py-8">
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
                    {plan.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">{plan.subtitle}</p>
                  <p className="mt-5 text-3xl font-semibold text-slate-900">
                    {formatPrice(plan.priceInINR)}
                  </p>
                </div>

                <button
                  className="
                    mx-6 mb-6 rounded-md bg-[#3048d5] hover:bg-[#2336a8] 
                    text-white font-semibold text-sm py-3 cursor-pointer
                  "
                >
                  Post a Job
                </button>

                <ul className="flex-1 px-6 pb-4 space-y-3 text-sm text-slate-700">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-[2px] h-4 w-4 text-green-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="px-6 pb-6 flex items-center gap-1.5 text-xs text-slate-400">
                  <Info className="h-3.5 w-3.5" />
                  <span>Plan for one role at a time</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact */}
      <section className="w-full flex justify-center pb-16">
        <div className="w-[95%] max-w-4xl text-center text-sm sm:text-base text-slate-700">
          <p>
            Not sure what&apos;s the best plan for you?{" "}
            <span className="text-blue-700 font-semibold cursor-pointer">
              Contact us at <span className="underline">************</span>
            </span>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Pricing;
