import React from "react";

type Plan = {
  name: string;
  description: string;
  month: string;
  inscription: string;
  button1: string;
  button2: string;
};

const Plans: Plan[] = [
  {
    name: "Basic Plan",
    description:
      "Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.",
    month: "$9.99",
    inscription: "month",
    button1: "Start Free Trial",
    button2: "Choose Plan",
  },
  {
    name: "Standard Plan",
    description:
      "Access to a wider selection of movies and shows, including most new releases and exclusive content.",
    month: "$12.99",
    inscription: "month",
    button1: "Start Free Trial",
    button2: "Choose Plan",
  },
  {
    name: "Premium Plan",
    description:
      "Access to a widest selection of movies and shows, including all new releases and Offline Viewing.",
    month: "$14.99",
    inscription: "month",
    button1: "Start Free Trial",
    button2: "Choose Plan",
  },
];

export default function PlanCard() {
  return (
    <div className="flex flex-col gap-10 px-4 sm:px-6 md:px-10">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div className="flex-1">
        <h1 className="text-2xl sm:text-2xl md:text-3xl font-bold mb-2">
            Choose the plan that's right for you
          </h1>
          <p className="text-sm sm:text-sm md:text-base text-gray-400">
            Join StreamVibe and select from our flexible subscription options tailored to suit your viewing preferences. Get ready for non-stop entertainment!
          </p>
      </div>
        <div className="flex border border-zinc-700 rounded-lg p-1 gap-1 mt-4 md:mt-0">
          <button className="px-4 sm:px-5 py-2 rounded-md text-sm font-medium bg-zinc-900 text-white">
            Monthly
          </button>
          <button className="px-4 sm:px-5 py-2 rounded-md text-sm font-medium text-gray-400">
            Yearly
          </button>
        </div>
   </div>
    <div className="flex flex-col sm:flex-row flex-wrap gap-4">
      {Plans.map((plan, index) => (
        <div
          key={index}
          className="bg-zinc-900 border border-zinc-700 p-8 rounded-xl flex-1 min-w-[250px] text-white flex flex-col gap-4"
        >
          <h2 className="text-lg font-bold">{plan.name}</h2>
          <p className="text-gray-400 text-sm">
            {plan.description}
          </p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold">{plan.month}</span>
            <span className="text-sm text-gray-400">/{plan.inscription}</span>
          </div>
          <div className="flex gap-3 mt-2">
            <button className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white text-sm py-2 px-4 rounded-md transition-colors">
              {plan.button1}
            </button>
            <button className="flex-1 bg-red-600 hover:bg-red-500 text-white text-sm py-2 px-4 rounded-md transition-colors">
              {plan.button2}
            </button>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}