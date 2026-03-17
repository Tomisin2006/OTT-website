import React from "react";

type faq = {
  numbering: string;
  question: string;
  answer?: string;
};

const Faqs: faq[] = [
  {
    numbering: "01",
    question: "What is StreamVibe?",
    answer:
      "StreamVibe is a streaming service that allows you to watch movies and shows on demand.",
  },
  {
    numbering: "02",
    question: "How much does StreamVibe cost?",
  },
  {
    numbering: "03",
    question: "What content is available on StreamVibe?",
  },
  {
    numbering: "04",
    question: "How can I watch StreamVibe?",
  },
  {
    numbering: "05",
    question: "How do I sign up for StreamVibe?",
  },
  {
    numbering: "06",
    question: "What is the StreamVibe free trial?",
  },
  {
    numbering: "07",
    question: "How do I contact StreamVibe customer support?",
  },
  {
    numbering: "08",
    question: "What are the StreamVibe payment methods?",
  },
];
export default function Faqlist() {
  return (
    <div className=" text-white px-4 sm:px-6 md:px-10">
      <div className="container mx-auto py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-sm sm:text-lg md:text-3xl max-w-full sm:max-w-lg md:max-w-3xl">
              Frequently Asked Questions
            </h1>
            <p className="text-gray-400 mt-3 max-w-xl text-sm md:text-base">
              Got questions? We've got answers! Check out our FAQ section to
              find answers to the most common questions about StreamVibe.
            </p>
          </div>
 <div className="mt-4 md:mt-0">
            <button className="bg-red-600 hover:bg-red-700 transition px-4 sm:px-6 py-2 sm:py-3 rounded-xl text-white whitespace-nowrap text-sm sm:text-base">
              Ask a Question
            </button>
          </div>
</div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 md:gap-x-12">
{Faqs.map((item, index) => (
            <div
              key={index}
              className="border-b border-red-500/30 py-4 sm:py-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  <span className="font-bold px-3 py-2 sm:px-4 sm:py-3 rounded-xl bg-zinc-900 text-white text-sm sm:text-base">
                    {item.numbering}
                  </span>
                  <div>
                    <h2 className="text-sm sm:text-base md:text-lg font-semibold">
                      {item.question}
                    </h2>
     {index === 0 && item.answer && (
                      <p className="text-sm text-gray-400 mt-2 max-w-md">
                        {item.answer}
                      </p>
                    )} </div>
</div>
<span className="text-xl text-gray-400">
{index === 0 ? "−" : "+"}
 </span>
  </div>
</div>
 ))}
</div>
</div>
    </div>
  );
}