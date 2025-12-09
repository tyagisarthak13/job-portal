import React, { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/job-portal-logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false); // Mobile menu
  const [activeMenu, setActiveMenu] = useState(null); // Desktop dropdowns

  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef(null); // Wrap entire clickable menu area

  /* ----------------------- Toggle Desktop Dropdown ----------------------- */
  const toggleMenu = (name) => {
    setActiveMenu((prev) => (prev === name ? null : name));
  };

  /* ----------------------- Close Menus on Navigation ----------------------- */
  const handleNavigate = () => {
    setActiveMenu(null);
    setOpen(false);
  };

  /* ----------------------- Smooth Scroll Logic ----------------------- */
  const scrollToSection = (id) => {
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        setTimeout(tryScroll, 50); // retry until home mounts
      }
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(tryScroll, 200);
    } else {
      tryScroll();
    }
  };

  /* ----------------------- Close Menus on Outside Click ----------------------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setActiveMenu(null); // Close desktop dropdown
        setOpen(false); // Close mobile dropdown
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Entire nav area wrapped for outside click detection */}
      <div ref={menuRef}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <Link
            to="/"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = "/"; // force reload always
            }}
            className="flex items-center cursor-pointer"
          >
            <img
              src={logo}
              alt="Logo"
              className="h-17 w-auto object-contain mix-blend-darken"
            />
          </Link>

          {/* ------------------------ Desktop Nav ------------------------- */}
          <nav className="hidden lg:flex items-center gap-12 text-[15px] font-medium text-slate-700">
            {/* Candidate */}
            <Dropdown
              title="Candidate"
              name="candidate"
              activeMenu={activeMenu}
              toggleMenu={toggleMenu}
            >
              <LinkItem
                label="Search Jobs"
                to="/choose-role"
                onNavigate={handleNavigate}
              />
              <LinkItem
                label="Interview Tips"
                to="/interview-tips"
                onNavigate={handleNavigate}
              />
            </Dropdown>

            {/* Employer */}
            <Dropdown
              title="Employer"
              name="employer"
              activeMenu={activeMenu}
              toggleMenu={toggleMenu}
            >
              <LinkItem
                label="Start Hiring"
                to="/choose-role"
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
              {/* FAQ - scroll to section on Home and close menus */}
              <button
                onClick={() => {
                  handleNavigate();
                  scrollToSection("faq-section");
                }}
                className="block w-full px-4 py-2 text-left text-[14px] text-slate-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
              >
                FAQs
              </button>
            </Dropdown>

            {/* Company */}
            <Dropdown
              title="Company"
              name="company"
              activeMenu={activeMenu}
              toggleMenu={toggleMenu}
            >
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
                label="Terms & Conditions"
                to="/terms"
                onNavigate={handleNavigate}
              />
            </Dropdown>
          </nav>

          {/* ------------------------- Desktop CTA ------------------------- */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => navigate("/choose-role")}
              className="rounded-md border border-blue-700 px-4 py-1.5 text-[14px] font-semibold text-blue-700 cursor-pointer"
            >
              Find a Job
            </button>

            <Link
              to="/choose-role"
              onClick={handleNavigate}
              className="rounded-md bg-blue-700 px-4 py-1.5 text-[14px] font-semibold text-white flex items-center gap-1 cursor-pointer"
            >
              Hire Now
              <ChevronDown size={14} />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-1.5"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* ------------------------- Mobile Menu -------------------------- */}
        {open && (
          <div className="bg-white border-t lg:hidden">
            <nav className="mx-auto max-w-7xl flex flex-col gap-2 px-4 py-3 text-sm font-medium text-slate-700">
              {/* Candidate */}
              <MobileMenu
                title="Candidate"
                active={activeMenu === "candidate"}
                toggle={() => toggleMenu("candidate")}
                options={[
                  { label: "Search Jobs", to: "/choose-role" },
                  { label: "Interview Tips", to: "/interview-tips" },
                ]}
                onNavigate={handleNavigate}
                scrollToSection={scrollToSection}
              />

              {/* Employer */}
              <MobileMenu
                title="Employer"
                active={activeMenu === "employer"}
                toggle={() => toggleMenu("employer")}
                options={[
                  { label: "Start Hiring", to: "/choose-role" },
                  { label: "Pricing Plans", to: "/pricing" },
                  { label: "Refund Policy", to: "/refund-policy" },
                  { label: "FAQs", scrollId: "faq-section" }, // ⭐ scroll on mobile
                ]}
                onNavigate={handleNavigate}
                scrollToSection={scrollToSection}
              />

              {/* Company */}
              <MobileMenu
                title="Company"
                active={activeMenu === "company"}
                toggle={() => toggleMenu("company")}
                options={[
                  { label: "About Us", to: "/about" },
                  { label: "Contact", to: "/contact" },
                  { label: "Privacy Policy", to: "/privacy-policy" },
                  { label: "Terms & Conditions", to: "/terms" },
                ]}
                onNavigate={handleNavigate}
                scrollToSection={scrollToSection}
              />

              {/* ----------- Mobile CTA Buttons ----------- */}
              <div className="mt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    handleNavigate();
                    navigate("/choose-role");
                  }}
                  className="rounded-lg border border-blue-700 px-4 py-2 font-semibold text-blue-700 text-center"
                >
                  Find a Job
                </button>

                <Link
                  to="/choose-role"
                  onClick={handleNavigate}
                  className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white text-center"
                >
                  Hire Now
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

/* ------------------------- Reusable Components ------------------------- */

const Dropdown = ({ title, name, activeMenu, toggleMenu, children }) => (
  <div className="relative">
    <button
      onClick={() => toggleMenu(name)}
      className="flex items-center gap-1 hover:text-blue-700 transition cursor-pointer"
    >
      {title}
      <ChevronDown
        size={15}
        className={`transition-transform ${
          activeMenu === name ? "rotate-180" : ""
        }`}
      />
    </button>

    {activeMenu === name && (
      <div className="absolute left-0 mt-3 w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-40">
        {children}
      </div>
    )}
  </div>
);

const LinkItem = ({ label, to, onNavigate }) => (
  <Link
    to={to}
    onClick={onNavigate}
    className="block w-full px-4 py-2 text-left text-[14px] text-slate-700 hover:bg-blue-50 hover:text-blue-700"
  >
    {label}
  </Link>
);

const MobileMenu = ({
  title,
  active,
  toggle,
  options,
  onNavigate,
  scrollToSection,
}) => (
  <div>
    <button
      onClick={toggle}
      className="flex justify-between w-full py-1.5 cursor-pointer"
    >
      {title}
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
              className="block w-full text-left text-[13px] py-1 text-slate-600 hover:text-blue-700 cursor-pointer"
            >
              {opt.label}
            </button>
          ) : (
            <Link
              key={opt.label}
              to={opt.to}
              onClick={onNavigate}
              className="block text-left text-[13px] py-1 text-slate-600 hover:text-blue-700"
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
