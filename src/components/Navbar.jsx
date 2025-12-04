import React, { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef(null);

  const toggleMenu = (name) => {
    setActiveMenu((prev) => (prev === name ? null : name));
  };

  const handleNavigate = () => {
    setActiveMenu(null);
    setOpen(false);
  };

  /* ---------- Smooth scroll helper ---------- */
  const scrollToSection = (id) => {
    const doScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(doScroll, 250);
    } else {
      doScroll();
    }
  };

  /* ---------- Close mobile menu on outside click ---------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (open && menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
        setActiveMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          to="/"
          onClick={handleNavigate}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-blue-700 text-blue-700 font-bold text-lg">
            Wj
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[15px] font-semibold text-slate-900 tracking-tight">
              WorkIndia Clone
            </span>
            <span className="text-[12px] text-slate-500">
              Jobs for everyone
            </span>
          </div>
        </Link>

        {/* Desktop center nav */}
        <nav className="hidden items-center gap-12 text-[15px] font-medium text-slate-700 lg:flex">
          {/* Candidate */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("candidate")}
              className="flex items-center gap-1 hover:text-blue-700 transition cursor-pointer"
            >
              Candidate
              <ChevronDown
                size={15}
                className={`transition-transform ${
                  activeMenu === "candidate" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeMenu === "candidate" && (
              <div className="absolute left-0 mt-3 w-56 rounded-xl bg-white py-2 shadow-xl border border-slate-200 animate-fadeIn">
                {/* Scroll to Search Candidate Database */}
                <ScrollItem
                  label="Search Jobs"
                  scrollId="search-jobs-section"
                  onNavigate={handleNavigate}
                  scrollToSection={scrollToSection}
                />
                {/* Scroll to Categories / Hire section */}
                <ScrollItem
                  label="Find Jobs by Category"
                  scrollId="job-categories-section"
                  onNavigate={handleNavigate}
                  scrollToSection={scrollToSection}
                />
                <LinkItem
                  label="Interview Tips"
                  to="/interview-tips"
                  onNavigate={handleNavigate}
                />
              </div>
            )}
          </div>

          {/* Employer */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("employer")}
              className="flex items-center gap-1 hover:text-blue-700 transition cursor-pointer"
            >
              Employer
              <ChevronDown
                size={15}
                className={`transition-transform ${
                  activeMenu === "employer" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeMenu === "employer" && (
              <div className="absolute left-0 mt-3 w-56 rounded-xl bg-white py-2 shadow-xl border border-slate-200 animate-fadeIn">
                <LinkItem
                  label="Post a Job"
                  to="/post-job"
                  onNavigate={handleNavigate}
                />
                <LinkItem
                  label="Pricing Plans"
                  to="/pricing"
                  onNavigate={handleNavigate}
                />
                <LinkItem
                  label="Refund Policy"
                  to="/refund-policy"
                  onNavigate={handleNavigate}
                />
                {/* Scroll to FAQ section on Home */}
                <ScrollItem
                  label="FAQs"
                  scrollId="faq-section"
                  onNavigate={handleNavigate}
                  scrollToSection={scrollToSection}
                />
              </div>
            )}
          </div>

          {/* Company */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("company")}
              className="flex items-center gap-1 hover:text-blue-700 transition cursor-pointer"
            >
              Company
              <ChevronDown
                size={15}
                className={`transition-transform ${
                  activeMenu === "company" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeMenu === "company" && (
              <div className="absolute left-0 mt-3 w-52 rounded-xl bg-white py-2 shadow-xl border border-slate-200 animate-fadeIn">
                <LinkItem
                  label="About Us"
                  to="/about"
                  onNavigate={handleNavigate}
                />
                <LinkItem
                  label="Contact"
                  to="/contact"
                  onNavigate={handleNavigate}
                />
                <LinkItem
                  label="Privacy Policy"
                  to="/privacy-policy"
                  onNavigate={handleNavigate}
                />
                <LinkItem
                  label="Terms and Conditions"
                  to="/terms"
                  onNavigate={handleNavigate}
                />
              </div>
            )}
          </div>
        </nav>

        {/* Desktop right CTAs */}
        <div className="hidden items-center gap-4 lg:flex">
          <button
            onClick={() => scrollToSection("search-jobs-section")}
            className="rounded-md border border-blue-700 px-4 py-1.5 text-[14px] font-semibold text-blue-700 cursor-pointer"
          >
            Find a job
          </button>
          <Link
            to="/post-job"
            onClick={handleNavigate}
            className="flex items-center gap-1 rounded-md bg-blue-700 px-4 py-1.5 text-[14px] font-semibold text-white cursor-pointer"
          >
            Hire Now
            <ChevronDown size={14} />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-1.5"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div ref={menuRef} className="border-t bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3 text-sm font-medium text-slate-700">
            {/* Candidate mobile */}
            <MobileMenuItem
              title="Candidate"
              active={activeMenu === "candidate"}
              toggle={() => toggleMenu("candidate")}
              options={[
                { label: "Search Jobs", scrollId: "search-jobs-section" },
                {
                  label: "Find Jobs by Category",
                  scrollId: "job-categories-section",
                },
                { label: "Interview Tips", to: "/interview-tips" },
              ]}
              onNavigate={handleNavigate}
              scrollToSection={scrollToSection}
            />

            {/* Employer mobile */}
            <MobileMenuItem
              title="Employer"
              active={activeMenu === "employer"}
              toggle={() => toggleMenu("employer")}
              options={[
                { label: "Post a Job", to: "/post-job" },
                { label: "Pricing Plans", to: "/pricing" },
                { label: "Refund Policy", to: "/refund-policy" },
                { label: "FAQs", scrollId: "faq-section" },
              ]}
              onNavigate={handleNavigate}
              scrollToSection={scrollToSection}
            />

            {/* Company mobile */}
            <MobileMenuItem
              title="Company"
              active={activeMenu === "company"}
              toggle={() => toggleMenu("company")}
              options={[
                { label: "About Us", to: "/about" },
                { label: "Contact us", to: "/contact" },
                { label: "Privacy Policy", to: "/privacy-policy" },
                { label: "Terms and conditions", to: "/terms" },
              ]}
              onNavigate={handleNavigate}
              scrollToSection={scrollToSection}
            />

            {/* CTAs */}
            <div className="mt-3 flex flex-col gap-2">
              <button
                onClick={() => {
                  handleNavigate();
                  scrollToSection("search-jobs-section");
                }}
                className="rounded-lg border border-blue-700 px-4 py-2 font-semibold text-blue-700 text-center"
              >
                Find a job
              </button>
              <Link
                to="/post-job"
                onClick={handleNavigate}
                className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white text-center"
              >
                Hire Now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

/* ------- Desktop scroll item ------- */
const ScrollItem = ({ label, scrollId, onNavigate, scrollToSection }) => (
  <button
    onClick={() => {
      onNavigate();
      scrollToSection(scrollId);
    }}
    className="block w-full px-4 py-2 text-left text-[14px] text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition rounded-md cursor-pointer"
  >
    {label}
  </button>
);

/* ------- Desktop link item ------- */
const LinkItem = ({ label, to, onNavigate }) => (
  <Link
    to={to}
    onClick={onNavigate}
    className="block w-full px-4 py-2 text-left text-[14px] text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition rounded-md cursor-pointer"
  >
    {label}
  </Link>
);

/* ------- Mobile submenu ------- */
const MobileMenuItem = ({
  title,
  active,
  toggle,
  options,
  onNavigate,
  scrollToSection,
}) => (
  <div>
    <button
      className="flex w-full items-center justify-between py-1.5 cursor-pointer"
      onClick={toggle}
    >
      <span>{title}</span>
      <ChevronDown
        size={16}
        className={`transition-transform ${active ? "rotate-180" : ""}`}
      />
    </button>

    {active && (
      <div className="ml-4 mt-1 space-y-1">
        {options.map((opt) =>
          opt.scrollId ? (
            <button
              key={opt.label}
              onClick={() => {
                onNavigate();
                scrollToSection(opt.scrollId);
              }}
              className="block w-full text-left text-[13px] text-slate-600 py-1 hover:text-blue-700 cursor-pointer"
            >
              {opt.label}
            </button>
          ) : (
            <Link
              key={opt.label}
              to={opt.to}
              onClick={onNavigate}
              className="block w-full text-left text-[13px] text-slate-600 py-1 hover:text-blue-700 cursor-pointer"
            >
              {opt.label}
            </Link>
          )
        )}
      </div>
    )}
  </div>
);

export default Navbar;
