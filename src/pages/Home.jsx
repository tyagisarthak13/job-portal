import React from "react";
import { useNavigate } from "react-router-dom";
import SearchCandidateDatabase from "../components/SearchCandidateDatabase";

import landingHero from "../assets/landingHero.png";
import ola from "../assets/ola.png";
import licious from "../assets/licious.png";
import tata from "../assets/tata.png";
// import urbanCompany from "../assets/urbanCompany.png";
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
            onClick={() => navigate("/search-jobs")}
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
        <div className="w-full max-w-7xl px-1 flex items-center justify-between gap-10">
          <img
            src={ola}
            alt="OLA"
            className="h-9 sm:h-11 object-contain opacity-80"
          />
          <img
            src={swiggy}
            alt="Swiggy"
            className="h-9 sm:h-11 object-contain opacity-80"
          />
          <img
            src={zomato}
            alt="Zomato"
            className="h-9 sm:h-11 object-contain opacity-80"
          />
          {/* <img
            src={urbanCompany}
            alt="Urban Company"
            className="h-9 sm:h-11 object-contain opacity-80"
          /> */}
          <img
            src={tata}
            alt="Tata"
            className="h-9 sm:h-11 object-contain opacity-80"
          />
          {/* <img
            src={hdfc}
            alt="HDFC"
            className="h-9 sm:h-11 object-contain opacity-80"
          />
          <img
            src={licious}
            alt="Licious"
            className="h-9 sm:h-11 object-contain opacity-80"
          /> */}
        </div>

        {/* Bottom Text */}
        <p className="mt-10 text-lg sm:text-2xl text-slate-800 font-semibold text-center px-6 leading-snug">
          38L+ top companies trust{" "}
          <span className="text-blue-700">WorkIndia</span> for their hiring
          needs.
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
