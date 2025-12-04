import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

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
      text: "WorkIndia saved us hours by filtering relevant candidates. Very efficient in sourcing quality profiles. Impressed with their speed.",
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
      text: "WorkIndia consistently provided relevant profiles. Helped us hire delivery staff fast. Their process is reliable and effective.",
      rating: 5,
    },
    {
      name: "Neha Gupta",
      role: "Clinic Owner",
      initials: "N",
      title: "Hassle-free hiring",
      text: "The app made it easy to find experienced staff. Very organized and time-saving. Will surely use it for future openings.",
      rating: 5,
    },
    {
      name: "Rohit Sheth",
      role: "Event Agency Owner",
      initials: "R",
      title: "Perfect for urgent hiring",
      text: "Needed people on short notice and WorkIndia delivered. Got trained candidates quickly. Excellent for last-minute requirements.",
      rating: 5,
    },
  ];

  const [index, setIndex] = useState(0); // starting index of visible reviews

  const maxIndex = Math.max(0, reviews.length - 2); // since we show 2 at a time

  const handlePrev = () => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 2));
  };

  const handleNext = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 2));
  };

  const visibleReviews = reviews.slice(index, index + 2);

  return (
    <section className="w-full bg-white py-16 flex justify-center">
      <div className="w-[95%] max-w-7xl">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-slate-800 mb-10">
          Employer Reviews
          <span className="block relative w-fit mt-1">
            <span className="absolute left-0 h-[3px] w-28 bg-yellow-400"></span>
          </span>
        </h2>

        {/* Reviews container */}
        <div className="relative">
          {/* White card background for both reviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl border border-slate-100 shadow-md overflow-hidden">
            {visibleReviews.map((review, idx) => (
              <article
                key={idx}
                className="p-8 sm:p-10 border-slate-100 last:border-l md:last:border-l md:border-l"
              >
                {/* Top row: avatar + name + rating */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="h-12 w-12 rounded-full bg-pink-600 flex items-center justify-center text-white text-lg font-semibold">
                      {review.initials}
                    </div>
                    <div>
                      <p className="text-base font-semibold text-slate-800">
                        {review.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {review.role}
                      </p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>

                {/* Title in quotes */}
                <p className="text-sm sm:text-base font-semibold text-slate-800 mb-3">
                  &quot;{review.title}&quot;
                </p>

                {/* Body text */}
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
                  {review.text}
                </p>
              </article>
            ))}
          </div>

          {/* Left arrow */}
          <button
            type="button"
            onClick={handlePrev}
            className="
              hidden md:flex
              items-center justify-center
              h-10 w-10
              rounded-full
              bg-[#3B4EB5]
              text-white
              shadow-md
              absolute
              left-[-20px]
              top-1/2
              -translate-y-1/2
              cursor-pointer
            "
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right arrow */}
          <button
            type="button"
            onClick={handleNext}
            className="
              hidden md:flex
              items-center justify-center
              h-10 w-10
              rounded-full
              bg-[#3B4EB5]
              text-white
              shadow-md
              absolute
              right-[-20px]
              top-1/2
              -translate-y-1/2
              cursor-pointer
            "
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
