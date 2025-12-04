import React from "react";
import {
  Facebook,
  Linkedin,
  Twitter,
  Youtube,
  Instagram,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import hire from "../assets/i-want-hire-shadow.png";
import job from "../assets/i-want-job-shadow.png";

const Footer = () => {
  return (
    <footer className="w-full bg-[#2E44C9] text-white relative pt-32 pb-20">
      {/* Curved Top SVG */}
      <div className="absolute top-0 left-0 w-full -mt-10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 200">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,64L80,58.7C160,53,320,43,480,42.7C640,43,800,53,960,64C1120,75,1280,85,1360,90.7L1440,96V0H0Z"
          ></path>
        </svg>
      </div>

      <div className="w-[95%] max-w-7xl mx-auto relative z-10 flex flex-col items-center">
        {/* Follow Us */}
        <h3 className="text-2xl font-semibold">Follow Us</h3>
        <span className="h-[3px] w-16 bg-yellow-400 mt-1 mb-6" />

        {/* Social Icons */}
        <div className="flex items-center gap-8 mt-4 mb-10">
          <Facebook className="h-7 w-7 opacity-90 cursor-pointer" />
          <Linkedin className="h-7 w-7 opacity-90 cursor-pointer" />
          <Twitter className="h-7 w-7 opacity-90 cursor-pointer" />
          <Youtube className="h-7 w-7 opacity-90 cursor-pointer" />
          <Instagram className="h-7 w-7 opacity-90 cursor-pointer" />
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm opacity-90 mb-12">
          <span className="cursor-pointer hover:underline">About</span>
          <span className="cursor-pointer hover:underline">Careers</span>
          <span className="cursor-pointer hover:underline">Culture</span>
          <span className="cursor-pointer hover:underline">Contact Us</span>
          <span className="cursor-pointer hover:underline">Interview Tips</span>
          <span className="cursor-pointer hover:underline">Sitemap</span>
          <span className="cursor-pointer hover:underline">Privacy</span>
          <span className="cursor-pointer hover:underline">Refund Policy</span>
          <span className="cursor-pointer hover:underline">Terms</span>
          <span className="cursor-pointer hover:underline">
            Free Job Alerts
          </span>
        </div>

        {/* Bottom Cards */}
        <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6 justify-items-center">
          {/* Hire Card */}
          <div
            className="
              relative
              cursor-pointer
              rounded-2xl
              overflow-hidden
              shadow-[0_10px_30px_rgba(0,0,0,0.35)]
            "
            style={{
              width: "420px",
              maxWidth: "100%",
            }}
          >
            {/* Image IS the card - Fixed to cover entire area */}
            <img
              src={hire}
              alt="I want to Hire"
              className="block w-full h-full object-cover"
            />

            {/* Overlay content */}
            <div className="absolute inset-0 px-6 py-5 flex flex-col justify-between">
              {/* Title + arrow */}
              <div className="flex items-center justify-end gap-3 mt-2">
                <h4 className="text-2xl font-semibold text-white">
                  I want to Hire
                </h4>
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-white text-[#2E44C9]">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>

              {/* Bottom CTA */}
              <button className="flex items-center justify-end gap-2 text-xs sm:text-sm text-white opacity-95">
                <span>Post a New Job</span>
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Job Card */}
          <div
            className="
              relative
              cursor-pointer
              rounded-2xl
              overflow-hidden
              shadow-[0_10px_30px_rgba(0,0,0,0.35)]
            "
            style={{
              width: "420px",
              maxWidth: "100%",
            }}
          >
            {/* Image IS the card - Fixed to cover entire area */}
            <img
              src={job}
              alt="I want a Job"
              className="block w-full h-full object-cover"
            />

            {/* Overlay content */}
            <div className="absolute inset-0 px-6 py-5 flex flex-col justify-between">
              {/* Title + arrow */}
              <div className="flex items-center justify-end gap-3 mt-2">
                <h4 className="text-2xl font-semibold text-white">
                  I want a Job
                </h4>
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-white text-[#2E44C9]">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>

              {/* Bottom CTA */}
              <button className="flex items-center justify-end gap-2 text-xs sm:text-sm text-white opacity-95">
                <span>Download the App</span>
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
