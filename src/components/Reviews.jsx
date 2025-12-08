import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Reviews = () => {
  const reviews = [
    {
      name: "Krish Parekh",
      role: "Home Owner",
      initials: "K",
      title: "Value for Money",
      text: "Posted a job and got calls within minutes. Hired the same day. Super smooth process and great pricing. Highly recommended.",
      rating: 5,
    },
    {
      name: "Shivendra",
      role: "Cars24",
      initials: "S",
      title: "Right candidate at an affordable price",
      text: "IMTC Global Manpower saved us hours by filtering relevant candidates. Very efficient in sourcing quality profiles. Impressed with their speed.",
      rating: 5,
    },
    {
      name: "Anita Sharma",
      role: "Restaurant Owner",
      initials: "A",
      title: "Fast and relevant hiring",
      text: "Needed staff urgently and got responses instantly. Candidates were nearby and fit the requirement well. Great experience overall.",
      rating: 5,
    },
    {
      name: "Rahul Mehta",
      role: "Retail Store Owner",
      initials: "R",
      title: "Easy to hire locally",
      text: "Received multiple calls from local candidates. The team provided excellent support. Made hiring easy for my store.",
      rating: 4,
    },
    {
      name: "Megha Soni",
      role: "Boutique Owner",
      initials: "M",
      title: "Smooth hiring journey",
      text: "Good quality applicants and quick responses. Posting a job was simple and effective. Very satisfied with the platform.",
      rating: 5,
    },
    {
      name: "Vikas Jain",
      role: "Logistics Manager",
      initials: "V",
      title: "Reliable hiring platform",
      text: "IMTC Global Manpower consistently provided relevant profiles. Helped us hire delivery staff fast. Their process is reliable and effective.",
      rating: 5,
    },
  ];

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev

  // Auto-change every 10s
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [reviews.length]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const nextIndex = (index + 1) % reviews.length;

  return (
    <section className="w-full bg-white py-16 flex justify-center">
      <div className="w-[95%] max-w-7xl">
        <h2 className="text-3xl sm:text-4xl font-semibold text-slate-800 mb-10">
          Employer Reviews
          <span className="block relative w-fit mt-1">
            <span className="absolute left-0 h-[3px] w-28 bg-yellow-400"></span>
          </span>
        </h2>

        <div className="relative flex items-center justify-between gap-6">
          {/* Left Review (Active) */}
          <div className="w-full md:w-1/2 relative bg-white rounded-2xl border border-slate-100 shadow-md p-8 sm:p-10">
            {/* Left Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-[-15px] top-1/2 -translate-y-1/2 
    bg-[#3B4EB5] text-white h-8 w-8 md:h-10 md:w-10 
    rounded-full flex items-center justify-center shadow-md z-20"
            >
              <ChevronLeft className="h-5 w-5 cursor-pointer" />
            </button>

            {/* Right Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-[-15px] top-1/2 -translate-y-1/2 
    bg-[#3B4EB5] text-white h-8 w-8 md:h-10 md:w-10 
    rounded-full flex items-center justify-center shadow-md z-20"
            >
              <ChevronRight className="h-5 w-5 cursor-pointer" />
            </button>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={{ x: direction === 1 ? 40 : -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: direction === 1 ? -40 : 40, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <ReviewCard {...reviews[index]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Review (Blurred & less important) */}
          <div className="hidden md:block w-1/2 relative bg-white rounded-2xl border border-slate-100 shadow-md p-8 sm:p-10 opacity-60 blur-[2px] scale-[0.97]">
            <ReviewCard {...reviews[nextIndex]} />
          </div>
        </div>
      </div>
    </section>
  );
};

const ReviewCard = ({ initials, name, role, rating, title, text }) => {
  return (
    <article>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-pink-600 flex items-center justify-center text-white text-lg font-semibold">
            {initials}
          </div>
          <div>
            <p className="text-base font-semibold text-slate-800">{name}</p>
            <p className="text-xs text-slate-500 mt-0.5">{role}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>

      <p className="text-sm sm:text-base font-semibold text-slate-800 mb-3">
        &quot;{title}&quot;
      </p>

      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
        {text}
      </p>
    </article>
  );
};

export default Reviews;
