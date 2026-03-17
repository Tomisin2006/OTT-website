import React from "react";

type Movies = {
  images: { svg: string };
  Genre: string;
};

const movieCard: Movies[] = [
  { 
    images: { svg: "/images/ContainerAction.svg" }, 
    Genre: "Action" 
},
  { 
    images: { svg: "/images/ContainerAdventure.svg" },
   Genre: "Adventure" 
},
  { 
    images: { svg: "/images/ContainerComedy.svg" }, 
    Genre: "Comedy" 
},
  { 
    images: { svg: "/images/ContainerDrama.svg" }, 
    Genre: "Drama" 
},
  { 
    images: { svg: "/images/ContainerHorror.svg" }, 
    Genre: "Horror" 
},
];

export default function Explore() {
  const movie = movieCard;

  return (
    <div className="flex flex-col px-4 sm:px-6 md:px-10 gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold">
            Explore our wide variety of categories
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-400 mt-2">
            Whether you're looking for a comedy to make you laugh, a drama to
            make you think, or a documentary to learn something new
          </p>
        </div>

        <div className="flex gap-2 sm:gap-4 mt-4 sm:mt-0">
          <img src="/icons/Button1.svg" alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
          <img src="/icons/indicatorsContainer.svg" alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
          <img src="/icons/Button2.svg" alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
        </div>
      </div>
<div className="pt-6 sm:pt-8 md:pt-10">
        <div className="flex sm-flex-wrap gap-4 justify-center sm:justify-start">
          {movie.map((items, index) => (
            <div
              key={index}
              className="bg-zinc-900 backdrop-blur-md p-4 rounded-xl flex flex-col items-center w-full sm:w-1/2 md:w-1/3 lg:w-1/5"
            >
              <img
                src={items.images.svg}
                alt={items.Genre}
                className="w-full h-auto object-contain mb-2"
              />
              <p className="text-white flex justify-between w-full">
                {items.Genre}
                <span>
                  <img src="/icons/Vector.svg" alt="Arrow" className="w-4 h-4" />
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}