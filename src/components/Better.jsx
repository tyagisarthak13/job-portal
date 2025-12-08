import React from "react";
import { useNavigate } from "react-router-dom";
import { Smartphone, BrainCircuit, Headset } from "lucide-react";

const Better = () => {
  const navigate = useNavigate();
  const features = [
    {
      title: "Simple Hiring",
      icon: <Smartphone className="h-10 w-10 text-white" />,
      text: "Receive calls from qualified candidates in under an hour of posting your job.",
    },
    {
      title: "Intelligent Recommendations",
      icon: <BrainCircuit className="h-10 w-10 text-white" />,
      text: "Only the best candidates are recommended by our ML as per your job needs.",
    },
    {
      title: "Priority customer support",
      icon: <Headset className="h-10 w-10 text-white" />,
      text: "Dedicated support for paid plan users to help you hire even faster.",
    },
  ];

  return (
    <section className="relative w-full bg-[#3B4EB5] text-white pt-32 pb-24 overflow-hidden">
      {/* TOP BIG CURVED WAVE */}
      <div className="absolute -top-1 left-0 w-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          className="w-full h-44"
        >
          <path
            fill="#3B4EB5"
            d="
              M0,96
              C240,160 480,0 720,64
              C960,128 1200,80 1440,32
              L1440,0
              L0,0
              Z
            "
          />
        </svg>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 w-[95%] max-w-7xl mx-auto flex flex-col items-center">
        {/* HEADING */}
        <h2 className="text-3xl sm:text-4xl font-semibold mb-12 text-center">
          What makes <span className="font-bold">IMTC Global Manpower</span>{" "}
          better?
          <span className="block relative w-fit mx-auto mt-1">
            <span className="absolute left-0 right-0 mx-auto h-[3px] w-32 bg-yellow-400" />
          </span>
        </h2>

        {/* 3 FEATURE ITEMS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-14 mt-4">
          {features.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center max-w-xs mx-auto"
            >
              {/* Icon bubble background */}
              <div className="relative mb-6">
                <div className="w-40 h-40 rounded-full bg-white/10 flex items-center justify-center">
                  <div className="w-28 h-28 rounded-full bg-white/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>

                <div className="absolute -top-4 -left-3 w-6 h-6 rounded-full bg-white/10" />
                <div className="absolute -bottom-3 right-0 w-4 h-4 rounded-full bg-white/10" />
              </div>

              {/* Title */}
              <p className="text-lg font-semibold mb-2">{item.title}</p>

              {/* Text */}
              <p className="text-sm leading-relaxed text-slate-100/80">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* CTA BUTTON — Transparent */}
        <div className="mt-25 flex justify-center">
          <button
            className="
              text-white
              text-lg
              font-semibold
              px-14
              py-4
              rounded-lg
              shadow-md
              border
              border-white
              cursor-pointer
              bg-transparent
            "
            onClick={() => navigate("/choose-role")}
          >
            Post Your Job
          </button>
        </div>
      </div>
    </section>
  );
};

export default Better;
