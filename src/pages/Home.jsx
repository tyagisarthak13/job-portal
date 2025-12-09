import React from "react";
import { useNavigate } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import SearchCandidateDatabase from "../components/SearchCandidateDatabase";

import ola from "../assets/ola.png";
import licious from "../assets/licious.png";
import tata from "../assets/tata.png";
import urbanCompany from "../assets/urbanCompany.png";
import hdfc from "../assets/hdfc.png";
import zomato from "../assets/zomato-brand.png";
import swiggy from "../assets/swiggy.png";
import jobPOrtalBanner2 from "../assets/jobPOrtalBanner2.png";

import StatsCards from "../components/StatsCards";
import EasySteps from "../components/EasySteps";
import Better from "../components/Better";
import Reviews from "../components/Reviews";
import HireSections from "../components/HireSections";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="bg-slate-50 min-h-[calc(100vh-4rem)]">
      <section className="relative w-full mb-20">
        {/* Responsive height for mobile */}
        <div className="relative w-full h-[450px] sm:h-auto aspect-[1200/628] sm:aspect-[1200/628]">
          <img
            src={jobPOrtalBanner2}
            alt="Hero"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

          {/* Content – responsive upward movement */}
          <div
            className="
      absolute inset-0 
      flex items-center px-6 sm:px-16 
      translate-y-0 
      sm:translate-y-[-40px] 
      md:translate-y-[-70px]
    "
          >
            <div className="max-w-xl text-white">
              <h1 className="text-3xl sm:text-5xl font-semibold leading-tight drop-shadow-md">
                <TypeAnimation
                  sequence={[
                    "Empowering Businesses with Global Talent",
                    5000,
                    "",
                    500,
                  ]}
                  wrapper="span"
                  speed={40}
                  deletionSpeed={60}
                  repeat={Infinity}
                  cursor={true}
                />
              </h1>

              <p className="mt-4 text-sm sm:text-lg opacity-90">
                A Division of IMTC Payment Solution LLP — Your Trusted Global
                Recruitment & Manpower Partner
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <button
                  onClick={() => navigate("/choose-role")}
                  className="px-6 py-3 bg-blue-700 text-white font-semibold text-sm rounded-xl shadow cursor-pointer"
                >
                  Hire Now
                </button>

                <button
                  onClick={() => navigate("/choose-role")}
                  className="px-6 py-3 bg-white text-blue-700 font-semibold text-sm rounded-xl hover:bg-slate-100 shadow transition cursor-pointer"
                >
                  Get a Job
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search candidate database card */}
      <SearchCandidateDatabase />

      {/* Partners Section */}
      <section className="w-full bg-slate-50 py-14 flex flex-col items-center">
        {/* Logos Row */}
        <div className="w-full max-w-7xl px-1 flex items-center justify-between gap-6 sm:gap-10">
          {/* Common wrapper for equal sizing */}
          {[ola, swiggy, zomato, tata, hdfc, licious, urbanCompany].map(
            (logo, index) => (
              <div
                key={index}
                className="h-10 sm:h-14 w-20 sm:w-24 flex items-center justify-center"
              >
                <img
                  src={logo}
                  alt="Logo"
                  className="h-full w-full object-contain opacity-80"
                />
              </div>
            )
          )}
        </div>

        {/* Bottom Text */}
        <p className="mt-10 text-lg sm:text-2xl text-slate-800 font-semibold text-center px-6 leading-snug">
          38L+ top companies trust{" "}
          <span className="text-blue-700">IMTC Global Manpower</span> for their
          hiring needs.
        </p>
      </section>

      {/* Stats Cards Section */}
      <StatsCards />

      {/* Easy Steps Section */}
      <EasySteps />

      {/* Better Section */}
      <Better />

      {/* Reviews Section */}
      <Reviews />

      {/* Hire Sections */}
      <HireSections />

      {/* FAQ Section */}
      <div id="faq-section">
        <FAQ />
      </div>

      <Footer />
    </main>
  );
};

export default Home;
