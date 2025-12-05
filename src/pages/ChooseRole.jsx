import React from "react";
import { useNavigate } from "react-router-dom";

import job from "../assets/job.avif";
import hire from "../assets/hire.jpg";

const ChooseRole = () => {
  const navigate = useNavigate();

  // If user clicks outside modal → go back home
  const closeModal = () => navigate("/");

  return (
    <div
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center px-4"
      onClick={closeModal}
    >
      <div
        className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl py-8 px-6 sm:px-10 flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 text-center mb-6">
          What do you want to do?
        </h2>

        {/* Two Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {/* WANT A JOB */}
          <a
            href="https://www.google.com/" // ⬅️ Replace with your job URL
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl overflow-hidden shadow-xl cursor-pointer bg-white block"
          >
            {/* Fixed equal height image container */}
            <div className="h-40 sm:h-48 w-full overflow-hidden">
              <img
                src={job}
                alt="I want a job"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Text */}
            <div className="py-4 text-center">
              <p className="text-lg font-semibold text-slate-900">
                I want a Job
              </p>
              <p className="text-[13px] text-blue-600 font-medium uppercase tracking-wide mt-1">
                Get Started →
              </p>
            </div>
          </a>

          {/* WANT TO HIRE */}
          <a
            href="https://www.google.com/" // ⬅️ Replace with your hire URL
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl overflow-hidden shadow-xl cursor-pointer bg-white block"
          >
            {/* Fixed equal height image container */}
            <div className="h-40 sm:h-48 w-full overflow-hidden">
              <img
                src={hire}
                alt="I want to hire people"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Text */}
            <div className="py-4 text-center">
              <p className="text-lg font-semibold text-slate-900">
                I want to Hire
              </p>
              <p className="text-[13px] text-blue-600 font-medium uppercase tracking-wide mt-1">
                Get Started →
              </p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ChooseRole;
