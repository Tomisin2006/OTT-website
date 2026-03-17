import React from "react";

export default function Trial() {
  return (
    <div className="flex justify-center px-4 sm:px-6 md:px-8 py-6">
      <div className="relative w-full max-w-6xl">
        <img
          className="rounded-lg w-full h-64 sm:h-80 md:h-96 lg:h-[400px] object-cover"
          src="/images/backgroundimage.png"
          alt="Background"
        />
<div className="absolute inset-0 flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 md:px-8 gap-4">
          <div className="flex flex-col gap-2 sm:gap-4 text-center md:text-left max-w-full md:max-w-lg">
            <h1 className="text-white text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold">
              Start your free trial today!
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-gray-500">
              This is a clear and concise call to action that encourages users
              to sign up for a free trial of StreamVibe.
            </p>
          </div>
 <div className="mt-4 md:mt-0 flex-shrink-0">
            <button className="bg-red-600 hover:bg-red-500 text-white text-sm sm:text-base py-2 px-4 sm:px-6 rounded-md transition-colors whitespace-nowrap">
              Start a Free Trial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}