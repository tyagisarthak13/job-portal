import React from "react";
import {
  Users,
  Building2,
  Target,
  Globe2,
  HeartHandshake,
  Award,
} from "lucide-react";

const About = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Top section */}
      <section className="w-full bg-white border-b border-slate-100 py-12 flex justify-center">
        <div className="w-[95%] max-w-6xl">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-4">
            About Us
            <span className="block relative w-fit mt-2">
              <span className="absolute left-0 h-[3px] w-32 bg-yellow-400" />
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mt-4">
            This WorkIndia-inspired platform is built to simplify blue and grey
            collar hiring for employers and job seekers. We help businesses find
            reliable candidates faster, and job seekers discover genuine local
            opportunities without middlemen.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="w-full py-12 flex justify-center">
        <div className="w-[95%] max-w-6xl space-y-12">
          {/* Stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StatCard
              icon={<Building2 className="h-6 w-6 text-blue-700" />}
              label="Employers Served"
              value="38L+"
              detail="Small businesses, startups and enterprises using us to hire."
            />
            <StatCard
              icon={<Users className="h-6 w-6 text-blue-700" />}
              label="Job Seekers"
              value="Millions"
              detail="Active job seekers searching for nearby opportunities."
            />
            <StatCard
              icon={<Globe2 className="h-6 w-6 text-blue-700" />}
              label="Cities Covered"
              value="750+"
              detail="Pan-India coverage across metros, Tier-2 and Tier-3 cities."
            />
          </div>

          {/* Mission & story */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-3">
                Our Mission
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-3">
                We want to make hiring for blue and grey collar jobs as simple
                as making a phone call. No agents, no long forms, no confusing
                portals — just direct connections between employers and job
                seekers.
              </p>
              <ul className="list-disc ml-5 space-y-2 text-sm text-slate-600">
                <li>
                  Give employers fast access to relevant, local candidates.
                </li>
                <li>
                  Help job seekers find genuine jobs in their own language.
                </li>
                <li>Use technology to remove middlemen and fake listings.</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-3">
                What We&apos;re Building
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-3">
                This project is a WorkIndia-style clone created to practice
                real-world product thinking, UI design and full-stack
                engineering — from landing pages to employer flows.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                On the backend, we focus on clean APIs, scalable architecture
                and secure data handling. On the frontend, we aim for a smooth,
                mobile-first experience for both employers and candidates.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">
              Our Values
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <ValueItem
                icon={<HeartHandshake className="h-6 w-6 text-blue-700" />}
                title="Trust & Transparency"
                text="Honest information, no fake promises and clear communication with both employers and job seekers."
              />
              <ValueItem
                icon={<Target className="h-6 w-6 text-blue-700" />}
                title="Outcome Focused"
                text="Designing each screen and feature with one goal in mind — faster, better hires."
              />
              <ValueItem
                icon={<Award className="h-6 w-6 text-blue-700" />}
                title="Continuous Learning"
                text="Using this project to sharpen UI, UX and backend skills while staying close to real business problems."
              />
            </div>
          </div>

          {/* How employers & candidates benefit */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-3">
                For Employers
              </h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>• Post jobs in minutes with clear expectations.</li>
                <li>• Get direct calls from relevant candidates.</li>
                <li>• Access a searchable candidate database.</li>
                <li>• Save time by avoiding fake or irrelevant leads.</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-3">
                For Job Seekers
              </h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>• Discover nearby jobs that match their skills.</li>
                <li>• Connect directly with employers, no agents.</li>
                <li>• Transparent salary and role expectations.</li>
                <li>• Simple, mobile-friendly experience.</li>
              </ul>
            </div>
          </div>

          {/* Closing line */}
          <div className="text-sm sm:text-base text-slate-600 max-w-3xl">
            <p>
              This project is still evolving — new pages, flows and features
              will be added over time. The goal is to keep it as close as
              possible to a real hiring product while experimenting with clean
              design and solid engineering practices.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

const StatCard = ({ icon, label, value, detail }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col gap-2">
    <div className="flex items-center gap-3">
      <div className="h-9 w-9 rounded-full bg-blue-50 flex items-center justify-center">
        {icon}
      </div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
    </div>
    <p className="text-2xl font-semibold text-slate-900">{value}</p>
    <p className="text-xs text-slate-500">{detail}</p>
  </div>
);

const ValueItem = ({ icon, title, text }) => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center">
        {icon}
      </div>
      <p className="text-sm font-semibold text-slate-900">{title}</p>
    </div>
    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{text}</p>
  </div>
);

export default About;
