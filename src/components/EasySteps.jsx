import React from "react";
import { useNavigate } from "react-router-dom";
import postAJob from "../assets/post-a-job.svg";
import getVerified from "../assets/get-verified.svg";
import getCallsHire from "../assets/get-calls-hire.svg";

const EasySteps = () => {
  const navigate = useNavigate();
  const steps = [
    {
      title: "Post a Job",
      image: postAJob,
      text: "Tell us what you need in a candidate in just 5-minutes.",
    },
    {
      title: "Get Verified",
      image: getVerified,
      text: "Our team will call to verify your employer account.",
    },
    {
      title: "Get calls. Hire.",
      image: getCallsHire,
      text: "You will get calls from relevant candidates within one hour or call them directly.",
    },
  ];

  const SVG_COLOR = "#4F64D9"; // A slightly lighter/more pastel blue than the button

  return (
    <section className="relative w-full bg-white pb-24 flex flex-col items-center -mt-4">
      {/* NEW SVG - Clean, simple, concave curve */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 100"
          className="w-full h-auto"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Path for a clean, downward (concave) curve */}
          <path
            fill={SVG_COLOR}
            d="M0,0 L0,50 C360,90 1080,90 1440,50 L1440,0 Z"
          />
        </svg>
      </div>

      {/* CONTENT CONTAINER - Original structure restored */}
      <div className="mt-6 w-[95%] max-w-7xl flex flex-col">
        {/* HEADING - Original structure restored */}
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-2 text-left">
          Get started in{" "}
          <span className="relative">
            3 easy steps
            <span className="absolute left-0 -bottom-1 w-full h-[4px] bg-yellow-400"></span>
          </span>
        </h2>

        {/* STEPS GRID - Original structure restored */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-20 place-items-center">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              {/* IMAGE - Original structure restored */}
              <img
                src={step.image}
                alt={step.title}
                className="h-48 sm:h-60 object-contain mb-6"
              />

              {/* TITLE - Original structure restored */}
              <p className="text-xl text-slate-800 font-semibold mb-3">
                {step.title}
              </p>

              {/* DESCRIPTION - Original structure restored */}
              <p className="text-sm sm:text-base text-slate-600 max-w-[250px] leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        {/* POST JOB BUTTON - Original structure restored */}
        <div className="mt-18 flex justify-center">
          <button
            className="
              bg-[#2E44C9]
              text-white 
              text-lg 
              font-semibold 
              px-14 
              py-4 
              rounded-lg
              shadow-md
              cursor-pointer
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

export default EasySteps;
