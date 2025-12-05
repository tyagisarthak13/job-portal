import React from "react";
import { FileText, PhoneCall, Flag } from "lucide-react";

const StatsCards = () => {
  const stats = [
    {
      icon: <FileText className="h-10 w-10 text-blue-500 opacity-80" />,
      number: "4Cr+",
      label: "Qualified Candidates",
    },
    {
      icon: <PhoneCall className="h-10 w-10 text-blue-500 opacity-80" />,
      number: "38L+",
      label: "Interviews per month",
    },
    {
      icon: <Flag className="h-10 w-10 text-blue-500 opacity-80" />,
      number: "750+",
      label: "Cities in India",
    },
  ];

  return (
    <section className="w-full bg-slate-50 py-16 flex justify-center">
      <div className="w-[95%] max-w-7xl grid grid-cols-1 sm:grid-cols-3 gap-8 place-items-center">
        {stats.map((item, index) => (
          <div
            key={index}
            className="
              flex flex-col items-center justify-center 
              bg-white
              rounded-3xl 
              h-48 w-full sm:w-64
              shadow-md
              border border-slate-200
              hover:shadow-lg hover:scale-[1.03]
              transition-all duration-300
            "
          >
            <div className="mb-3">{item.icon}</div>

            <p className="text-3xl font-bold text-blue-700 tracking-wide ml-3">
              {item.number}
            </p>

            <p className="text-sm text-slate-600 mt-1 font-medium">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsCards;
