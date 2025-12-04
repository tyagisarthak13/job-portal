import React from "react";
import {
  ClipboardList,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from "lucide-react";

const InterviewTips = () => {
  const beforeTips = [
    "Write a clear job description with must-have and good-to-have skills.",
    "Go through each shortlisted candidate’s profile before the call.",
    "Prepare a simple interview structure (intro, questions, salary, next steps).",
  ];

  const duringTips = [
    "Start by introducing yourself, the company and the role in simple language.",
    "Ask open-ended questions and let the candidate speak more than you.",
    "Be respectful of the candidate’s time and avoid distractions during the call.",
  ];

  const afterTips = [
    "Take 1–2 minutes to write quick notes after each interview.",
    "Compare candidates based on skills, attitude and stability – not just salary.",
    "Share next steps clearly and follow up when you have made a decision.",
  ];

  const dos = [
    "Be on time or call the candidate if you are running late.",
    "Ask role-related and scenario-based questions.",
    "Explain working hours, weekly offs and salary honestly.",
    "Give candidates a chance to ask their questions.",
  ];

  const donts = [
    "Don’t ask personal or illegal questions (religion, caste, marital status, etc.).",
    "Don’t promise salary or incentives that you cannot actually provide.",
    "Don’t talk rudely or judge candidates based only on English speaking.",
    "Don’t keep candidates waiting for feedback for many days.",
  ];

  const sampleQuestions = [
    "Tell me about your previous work experience related to this job.",
    "Why are you looking for a job change right now?",
    "How do you handle difficult customers or situations at work?",
    "What are your salary expectations and notice period?",
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Top container */}
      <section className="w-full bg-white py-12 flex justify-center border-b border-slate-100">
        <div className="w-[95%] max-w-6xl">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-4">
            Interview Tips <span className="text-slate-600">(Employer)</span>
            <span className="block relative w-fit mt-2">
              <span className="absolute left-0 h-[3px] w-36 bg-yellow-400" />
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mt-4">
            Good interviews help you hire the right person faster and reduce
            churn. Use these simple tips to structure your interviews,
            communicate clearly and create a great experience for candidates.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="w-full py-12 flex justify-center">
        <div className="w-[95%] max-w-6xl space-y-12">
          {/* 3-step cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <ClipboardList className="h-5 w-5 text-blue-700" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Before Interview
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                {beforeTips.map((tip, i) => (
                  <li key={i}>• {tip}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="h-5 w-5 text-blue-700" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">
                  During Interview
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                {duringTips.map((tip, i) => (
                  <li key={i}>• {tip}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-blue-700" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">
                  After Interview
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                {afterTips.map((tip, i) => (
                  <li key={i}>• {tip}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Do's & Don'ts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  Do&apos;s
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                {dos.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="h-5 w-5 text-rose-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  Don&apos;ts
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                {donts.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sample questions */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <HelpCircle className="h-5 w-5 text-blue-700" />
              <h3 className="text-lg font-semibold text-slate-900">
                Sample Questions You Can Ask
              </h3>
            </div>
            <p className="text-sm text-slate-600 mb-3">
              Use these questions to understand the candidate&apos;s experience,
              attitude and fit for the role:
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              {sampleQuestions.map((q, i) => (
                <li key={i}>• {q}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};

export default InterviewTips;
