import React from "react";
import { useNavigate } from "react-router-dom";
import SearchCandidateDatabase from "../components/SearchCandidateDatabase";

import landingHero from "../assets/landingHero.png";
import ola from "../assets/ola.png";
import licious from "../assets/licious.png";
import tata from "../assets/tata.png";
import urbanCompany from "../assets/urbanCompany.png";
import hdfc from "../assets/hdfc.png";
import zomato from "../assets/zomato-brand.png";
import swiggy from "../assets/swiggy.png";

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
      <section className="w-full bg-slate-50 py-10 flex flex-col items-center gap-6">
        {/* Banner Image */}
        <img
          src={landingHero}
          alt="Hero"
          className="
            w-[95%]
            max-w-6xl
            rounded-2xl
            shadow-lg
            object-cover
            md:h-[480px]
            h-[280px]
          "
        />

        {/* Buttons below image */}
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          <button
            className="w-40 py-3 bg-blue-700 text-white font-semibold text-sm rounded-xl shadow cursor-pointer"
            onClick={() => navigate("/choose-role")}
          >
            Hire Now
          </button>

          <button
            className="w-40 py-3 border border-blue-700 text-blue-700 font-semibold text-sm rounded-xl cursor-pointer"
            onClick={() => navigate("/choose-role")}
          >
            Get a Job
          </button>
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
      <FAQ />

      <Footer />
    </main>
  );
};

export default Home;
