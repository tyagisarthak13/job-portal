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

import { Link } from "react-router-dom";

import job from "../assets/job.avif";
import hire from "../assets/hire.jpg";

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
          <a
            href="https://www.facebook.com/share/1JPyqQzsJ1/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer"
          >
            <Facebook className="h-7 w-7 opacity-90 hover:opacity-100" />
          </a>

          <a
            href="https://www.linkedin.com/in/imtc-gurmeet-52b8b6392/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer"
          >
            <Linkedin className="h-7 w-7 opacity-90 hover:opacity-100" />
          </a>

          <a
            href="https://www.youtube.com/@IMTCPAYMENTSOLUTIONLLP"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer"
          >
            <Youtube className="h-7 w-7 opacity-90 hover:opacity-100" />
          </a>

          <a
            href="https://www.instagram.com/imtc_payment/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer"
          >
            <Instagram className="h-7 w-7 opacity-90 hover:opacity-100" />
          </a>
        </div>

        {/* Footer Links (Updated to <Link>) */}
        <div className="flex flex-wrap justify-center gap-6 text-sm opacity-90 mb-12">
          <Link to="/about" className="cursor-pointer hover:underline">
            About Us
          </Link>

          <Link to="/contact" className="cursor-pointer hover:underline">
            Contact
          </Link>

          <Link to="/interview-tips" className="cursor-pointer hover:underline">
            Interview Tips
          </Link>

          <Link to="/pricing" className="cursor-pointer hover:underline">
            Pricing
          </Link>

          <Link to="/privacy-policy" className="cursor-pointer hover:underline">
            Privacy Policy
          </Link>

          <Link to="/refund-policy" className="cursor-pointer hover:underline">
            Refund Policy
          </Link>

          <Link to="/terms" className="cursor-pointer hover:underline">
            Terms & Conditions
          </Link>

          <Link to="/faq" className="cursor-pointer hover:underline">
            FAQs
          </Link>
        </div>

        {/* Bottom Cards */}
        <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6 justify-items-center">
          {/* Hire Card */}
          <a
            href="https://www.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="
    relative block rounded-2xl overflow-hidden 
    shadow-[0_10px_30px_rgba(0,0,0,0.35)]
    bg-white cursor-pointer group
    w-[420px] max-w-full
  "
          >
            {/* Image */}
            <div className="h-44 sm:h-52 w-full overflow-hidden">
              <img
                src={hire}
                alt="I want to Hire"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 px-3 py-5 flex flex-col justify-end cursor-pointer">
              <button
                className="
        bg-white/90 backdrop-blur-sm
        text-blue-700 font-semibold text-sm
        px-5 py-2 rounded-full 
        shadow-md hover:bg-white transition
        self-end cursor-pointer
      "
              >
                Post a Job →
              </button>
            </div>
          </a>

          {/* Job Card */}
          <a
            href="https://www.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="
    relative block rounded-2xl overflow-hidden 
    shadow-[0_10px_30px_rgba(0,0,0,0.35)]
    bg-white cursor-pointer group
    w-[420px] max-w-full
  "
          >
            {/* Image */}
            <div className="h-44 sm:h-52 w-full overflow-hidden">
              <img
                src={job}
                alt="I want a Job"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 px-3 py-5 flex flex-col justify-end cursor-pointer">
              <button
                className="
        bg-white/90 backdrop-blur-sm
        text-blue-700 font-semibold text-sm
        px-5 py-2 rounded-full 
        shadow-md hover:bg-white transition
        self-end cursor-pointer
      "
              >
                Get Started →
              </button>
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
