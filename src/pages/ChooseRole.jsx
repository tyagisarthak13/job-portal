import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import wantJobImg from "../assets/i-want-job-shadow.png";
import wantHireImg from "../assets/i-want-hire-shadow.png";

const ChooseRole = () => {
  const navigate = useNavigate();

  const handleSelectJob = () => navigate("/search-jobs");
  const handleSelectHire = () => navigate("/post-job");

  // If user clicks outside → go back home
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
          <button
            onClick={handleSelectJob}
            className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer"
          >
            <img
              src={wantJobImg}
              className="w-full h-full object-cover"
              alt="I want a job"
            />
            <p className="absolute left-6 top-6 text-white text-xl font-semibold">
              I want a job
            </p>
          </button>

          {/* WANT TO HIRE */}
          <button
            onClick={handleSelectHire}
            className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer"
          >
            <img
              src={wantHireImg}
              className="w-full h-full object-cover"
              alt="I want to hire people"
            />
            <p className="absolute left-6 top-6 text-white text-xl font-semibold">
              I want to hire people
            </p>
          </button>
        </div>

        {/* Hindi links below */}
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-8 text-blue-700 text-sm">
          <button onClick={handleSelectJob} className="hover:underline">
            मुझे नौकरी चाहिए
          </button>
          <button onClick={handleSelectHire} className="hover:underline">
            मुझे लोग काम पे रखने है
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChooseRole;
