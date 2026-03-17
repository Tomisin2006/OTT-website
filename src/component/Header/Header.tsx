import React from "react";

export default function Header() {
  return (
    <div className="relative flex flex-col">
      <div className="relative bg-[url(/images/SubContainer.png)] bg-cover bg-center bg-no-repeat h-[80vh] sm:h-[90vh] md:h-screen w-full overflow-auto" />
      <div className="text-center justify-center flex flex-col gap-4 sm:gap-6 md:gap-6 -mt-5 px-4 sm:px-6 md:px-12 opacity-60">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl">
          The Best Streaming Experience
        </h1>
<p className="text-xs sm:text-sm md:text-sm lg:text-sm whitespace-pre-line text-gray-500">
          {`StreamVibe is the best streaming experience for watching your favorite movies and shows on demand, anytime, anywhere. With
StreamVibe, you can enjoy a wide variety of content, including the latest blockbusters, classic movies, popular TV shows, and more.
You can also create your own watchlists, so you can easily find the content you want to watch`}
        </p>
<div className="flex justify-center mt-2 sm:mt-4">
          <button className="flex items-center gap-1 bg-red-700 rounded-xl px-3 py-3 text-sm text-white">
            <img src="/Icons/icon.svg" alt="" className="w-4 h-4 sm:w-4 sm:h-4" />
            <span>Start Watching Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}