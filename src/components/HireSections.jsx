import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const HireSections = () => {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllCities, setShowAllCities] = useState(false);

  const jobCategories = [
    "Delivery",
    "Field Sales",
    "Telecalling",
    "Cook",
    "Accounts",
    "Retail",
    "Labourer",
    "Restaurant Staff",
    "Business Development",
    "Driver",
    "Back Office",
    "Receptionist",
    "Office Boy Peon",
    "Warehousing",
    "Online Marketing",
    "Digital Marketing",
    "Machine Operator",
    "Technician",
    "Housekeeping",
    "HR",
    "Security Guard",
    "Cashier",
    "Data Entry",
    "Electrician",
    "Beautician",
    "BPO",
    "Office Assistant",
    "Store Manager",
    "Production Helper",
  ];

  const cities = [
    "Mumbai",
    "Delhi / NCR",
    "Pune",
    "Ahmedabad",
    "Bengaluru",
    "Chennai",
    "Kolkata",
    "Lucknow",
    "Hyderabad",
    "Surat",
    "Jaipur",
    "Indore",
    "Nagpur",
    "Patna",
    "Kanpur",
    "Bhopal",
    "Thane",
    "Noida",
    "Gurugram",
    "Other 725 cities",
  ];

  const visibleCategories = showAllCategories
    ? jobCategories
    : jobCategories.slice(0, 18);

  const visibleCities = showAllCities ? cities : cities.slice(0, 10);

  return (
    <section className="w-full bg-white py-16 flex justify-center">
      <div className="w-[95%] max-w-7xl space-y-20">
        {/* Hire from 50+ Job Categories */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-800 mb-6">
            Hire from 50+ Job Categories
            <span className="block relative w-fit mt-1">
              <span className="absolute left-0 h-[3px] w-32 bg-yellow-400"></span>
            </span>
          </h2>

          {/* Pills */}
          <div className="flex flex-wrap gap-3">
            {visibleCategories.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#3B4EB5] text-white text-sm font-medium whitespace-nowrap"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Show all / less */}
          <button
            type="button"
            onClick={() => setShowAllCategories((prev) => !prev)}
            className="mt-8 flex items-center gap-1 text-sm font-medium text-blue-700 cursor-pointer mx-auto"
          >
            {showAllCategories ? "Show less" : "Show all"}
            {showAllCategories ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Hire from 750+ Cities */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-800 mb-6">
            Hire from 750+ Cities
            <span className="block relative w-fit mt-1">
              <span className="absolute left-0 h-[3px] w-28 bg-yellow-400"></span>
            </span>
          </h2>

          {/* City Pills */}
          <div className="flex flex-wrap gap-3">
            {visibleCities.map((city) => (
              <span
                key={city}
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#3B4EB5] text-white text-sm font-medium whitespace-nowrap"
              >
                {city}
              </span>
            ))}
          </div>

          {/* Show all / less */}
          <button
            type="button"
            onClick={() => setShowAllCities((prev) => !prev)}
            className="mt-8 flex items-center gap-1 text-sm font-medium text-blue-700 cursor-pointer mx-auto"
          >
            {showAllCities ? "Show less" : "Show all"}
            {showAllCities ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HireSections;
