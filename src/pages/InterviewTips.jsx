import React, { useState } from "react";
import {
  ClipboardList,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Briefcase,
  UserCheck,
} from "lucide-react";
import interviewTips from "../assets/interviewTips.jpg";
import { jobRoleContent } from "../utils/interviewTipsData";

// ---- Utility styles for Tailwind (avoid dynamic classnames) ----
const colorStyles = {
  blue: { bg: "bg-blue-100", text: "text-blue-600" },
  indigo: { bg: "bg-indigo-100", text: "text-indigo-600" },
  purple: { bg: "bg-purple-100", text: "text-purple-600" },
};

const iconColorStyles = {
  emerald: "text-emerald-600",
  rose: "text-rose-600",
};

// Sidebar navigation config (static)
const sidebarLinks = [
  { key: "GENERAL", label: "General Interview Tips", icon: UserCheck },
  { key: "SALES", label: "Sales / Marketing Questions", icon: Briefcase },
  {
    key: "ACCOUNTANT",
    label: "Accountant Interview Questions",
    icon: Briefcase,
  },
  {
    key: "BACKOFFICE",
    label: "Back Office Interview Questions",
    icon: Briefcase,
  },
  {
    key: "RECEPTIONIST",
    label: "Receptionist Interview Questions",
    icon: Briefcase,
  },
  { key: "RETAIL", label: "Retail Interview Questions", icon: Briefcase },
];

// --- Reusable Components ---

const TipCard = ({ icon: Icon, title, tips, color }) => {
  const styles = colorStyles[color] || colorStyles.blue;

  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100 p-7 sm:p-8 flex flex-col h-full">
      <div className="flex items-start gap-4 mb-5 sm:mb-6">
        <div
          className={`h-12 w-12 rounded-xl flex-shrink-0 flex items-center justify-center ${styles.bg}`}
        >
          <Icon className={`h-6 w-6 ${styles.text}`} strokeWidth={2.5} />
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mt-1">
          {title}
        </h2>
      </div>
      <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-700 flex-grow">
        {tips.map((tip, i) => (
          <li key={i} className="flex items-start">
            <span className="text-lg sm:text-xl text-gray-400 mr-3 mt-0.5">
              •
            </span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ChecklistCard = ({ title, items, Icon, iconColor }) => {
  const colorClass = iconColorStyles[iconColor] || "text-gray-700";

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-7 sm:p-8">
      <div className="flex items-center gap-3 mb-5 sm:mb-6">
        <Icon className={`h-6 w-6 ${colorClass}`} strokeWidth={2.5} />
        <h3 className="text-lg sm:text-xl font-bold text-gray-900">{title}</h3>
      </div>
      <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-700">
        {items.map((item, i) => (
          <li key={i} className="flex items-start">
            <span className="text-lg sm:text-xl text-gray-400 mr-3 mt-0.5">
              •
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// --- Sidebar Component (outside main render) ---

const Sidebar = ({ selectedCategory, onSelectCategory }) => (
  <aside className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 sm:p-6 sticky top-4">
    <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2 border-b pb-3">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50">
        <ClipboardList className="h-4 w-4 text-indigo-600" />
      </span>
      Interview Guides
    </h3>
    <ul className="space-y-1">
      {sidebarLinks.map((link) => {
        const isActive = selectedCategory === link.key;
        return (
          <li key={link.key}>
            <button
              type="button"
              onClick={() => onSelectCategory(link.key)}
              aria-pressed={isActive}
              className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors duration-200 text-xs sm:text-sm font-medium flex items-center gap-2 cursor-pointer ${
                isActive
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <link.icon className="h-4 w-4 flex-shrink-0" />
              <span className="line-clamp-1">{link.label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  </aside>
);

// --- MainContent Component (outside main render) ---

const MainContent = ({ content }) => (
  <div className="space-y-12 sm:space-y-14">
    <div className="text-left space-y-2">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
        {content.title}
      </h2>
      <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
        {content.description}
      </p>
    </div>

    {/* 3-step cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
      <TipCard
        icon={ClipboardList}
        title="Before Interview"
        tips={content.tips.before}
        color="blue"
      />
      <TipCard
        icon={Users}
        title="During Interview"
        tips={content.tips.during}
        color="indigo"
      />
      <TipCard
        icon={Clock}
        title="After Interview"
        tips={content.tips.after}
        color="purple"
      />
    </div>

    {/* Do's & Don'ts */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
      <ChecklistCard
        title="Do's"
        items={content.tips.dos}
        Icon={CheckCircle2}
        iconColor="emerald"
      />
      <ChecklistCard
        title="Don'ts"
        items={content.tips.donts}
        Icon={XCircle}
        iconColor="rose"
      />
    </div>

    {/* Sample questions */}
    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-7 sm:p-8">
      <div className="flex flex-wrap items-center gap-4 mb-5 sm:mb-6">
        <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-yellow-100">
          <HelpCircle className="h-5 w-5 text-yellow-600" />
        </div>
        <div>
          <h3 className="text-lg sm:text-2xl font-bold text-gray-900">
            Sample Questions You Can Ask
          </h3>
          <p className="text-xs sm:text-sm text-gray-600">
            Use these as a base and add your own role-specific questions.
          </p>
        </div>
      </div>
      <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-700">
        {content.tips.questions.map((q, i) => (
          <li
            key={i}
            className="flex items-start bg-gray-50 p-3 sm:p-4 rounded-lg border-l-4 border-yellow-400"
          >
            <span className="text-lg sm:text-xl text-yellow-500 mr-3 mt-0.5">
              •
            </span>
            <span>{q}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// --- Main Page Component ---

const InterviewTips = () => {
  const [selectedCategory, setSelectedCategory] = useState("GENERAL");

  // Safe fallback: if some key is missing, use GENERAL
  const content = jobRoleContent[selectedCategory] || jobRoleContent.GENERAL;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Top Banner */}
      <section className="w-full bg-indigo-700 text-white py-12 sm:py-16 flex justify-center">
        <div className="w-[95%] max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-indigo-200 font-semibold">
              IMTC Global Manpower · Employer Guide
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Interview Tips for Smarter Hiring
            </h1>
            <p className="text-sm sm:text-base text-indigo-100 max-w-xl">
              Switch between different job roles on the right and get
              ready-to-use, practical interview tips tailored for that category.
            </p>
          </div>

          {/* Image */}
          <div className="hidden md:flex h-56 sm:h-64 w-full rounded-3xl shadow-2xl overflow-hidden border border-indigo-500/40">
            <img
              src={interviewTips}
              alt="Interview discussion - IMTC Global Manpower"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="w-full py-12 sm:py-16 flex justify-center">
        <div className="w-[95%] max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Main Content Area */}
          <div className="lg:col-span-9">
            <MainContent content={content} />
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-3 order-first lg:order-last">
            <Sidebar
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default InterviewTips;
