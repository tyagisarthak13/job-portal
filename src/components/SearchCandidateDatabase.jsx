// src/components/SearchCandidateDatabase.jsx
import React, { useState } from "react";
import { Search } from "lucide-react";

const SearchCandidateDatabase = () => {
  const jobTitleOptions = [
    "Back Office",
    "Telecaller",
    "Delivery Executive",
    "Sales Executive",
    "Data Entry Operator",
    "Software Developer",
    "Data Scientist",
    "Customer Support",
  ];

  const cityOptions = [
    "Mumbai",
    "Delhi / NCR",
    "Bengaluru",
    "Pune",
    "Hyderabad",
    "Kolkata",
    "Noida",
    "Greater Noida",
    "Ghaziabad",
    "Meerut",
  ];

  const [candidateFilters, setCandidateFilters] = useState({
    jobTitle: "",
    city: "",
  });

  const [candidateSearchMessage, setCandidateSearchMessage] = useState("");

  const [jobTitleFocused, setJobTitleFocused] = useState(false);
  const [cityFocused, setCityFocused] = useState(false);

  const handleCandidateSearch = (e) => {
    e.preventDefault();

    if (!candidateFilters.jobTitle || !candidateFilters.city) {
      setCandidateSearchMessage("Please enter a job title and select a city.");
      return;
    }

    setCandidateSearchMessage(
      `Showing candidates for "${candidateFilters.jobTitle}" in "${candidateFilters.city}".`
    );

    console.log("Searching candidates with:", candidateFilters);
  };

  const filteredJobTitles = jobTitleOptions.filter((title) =>
    title.toLowerCase().includes(candidateFilters.jobTitle.toLowerCase())
  );

  const filteredCities = cityOptions.filter((city) =>
    city.toLowerCase().includes(candidateFilters.city.toLowerCase())
  );

  return (
    <section className="w-full pb-10 flex justify-center">
      <div
        className="
          w-[95%] max-w-5xl
          -mt-4 md:-mt-8
          rounded-3xl
          bg-white
          border border-slate-100
          shadow-[0_18px_45px_rgba(15,23,42,0.08)]
          px-4 sm:px-8 py-5 sm:py-6
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm sm:text-base font-semibold text-slate-900">
            Search candidate database
          </h2>
        </div>

        {/* Form */}
        <form onSubmit={handleCandidateSearch} className="mt-4">
          {/* Labels row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] font-medium uppercase tracking-wide text-slate-500">
            <span>Select job title</span>
            <span>Select city</span>
          </div>

          {/* Inputs row */}
          <div className="mt-1 flex flex-col sm:flex-row sm:items-stretch gap-3">
            {/* Job title input + suggestions */}
            <div className="flex-1">
              <div className="relative">
                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 sm:px-4 py-2.5 focus-within:border-blue-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                  <input
                    type="text"
                    placeholder="Eg. Back Office job"
                    value={candidateFilters.jobTitle}
                    onChange={(e) =>
                      setCandidateFilters((prev) => ({
                        ...prev,
                        jobTitle: e.target.value,
                      }))
                    }
                    onFocus={() => setJobTitleFocused(true)}
                    onBlur={() => {
                      setTimeout(() => setJobTitleFocused(false), 100);
                    }}
                    className="w-full bg-transparent text-xs sm:text-sm text-slate-700 outline-none"
                  />
                </div>

                {jobTitleFocused && filteredJobTitles.length > 0 && (
                  <ul className="absolute z-20 mt-1 max-h-40 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white text-xs sm:text-sm shadow-lg">
                    {filteredJobTitles.map((title) => (
                      <li
                        key={title}
                        className="cursor-pointer px-3 py-2 hover:bg-slate-50"
                        onMouseDown={() => {
                          setCandidateFilters((prev) => ({
                            ...prev,
                            jobTitle: title,
                          }));
                        }}
                      >
                        {title}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* City input + suggestions */}
            <div className="flex-1">
              <div className="relative">
                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 sm:px-4 py-2.5 focus-within:border-blue-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                  <input
                    type="text"
                    placeholder="Pick your city"
                    value={candidateFilters.city}
                    onChange={(e) =>
                      setCandidateFilters((prev) => ({
                        ...prev,
                        city: e.target.value,
                      }))
                    }
                    onFocus={() => setCityFocused(true)}
                    onBlur={() => {
                      setTimeout(() => setCityFocused(false), 100);
                    }}
                    className="w-full bg-transparent text-xs sm:text-sm text-slate-700 outline-none"
                  />
                </div>

                {cityFocused && filteredCities.length > 0 && (
                  <ul className="absolute z-20 mt-1 max-h-40 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white text-xs sm:text-sm shadow-lg">
                    {filteredCities.map((city) => (
                      <li
                        key={city}
                        className="cursor-pointer px-3 py-2 hover:bg-slate-50"
                        onMouseDown={() => {
                          setCandidateFilters((prev) => ({
                            ...prev,
                            city,
                          }));
                        }}
                      >
                        {city}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Search button */}
            <button
              type="button" // <-- important!
              onClick={() => window.open("https://www.google.com", "_blank")}
              className="
    sm:w-12 w-full
    flex items-center justify-center
    rounded-xl bg-blue-700
    px-4 py-2.5 cursor-pointer
    text-white
    hover:bg-blue-800 
  "
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>

        {/* Message below search */}
        {candidateSearchMessage && (
          <p className="mt-3 text-xs sm:text-[13px] text-slate-500">
            {candidateSearchMessage}
          </p>
        )}
      </div>
    </section>
  );
};

export default SearchCandidateDatabase;
