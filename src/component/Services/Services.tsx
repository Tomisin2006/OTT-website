import React from "react";

type device = {
  images: { svg: string };
  name: string;
  description: string;
};

const Devices: device[] = [
  { 
    images: { svg: "/Icons/smartphone.svg" }, 
    name: "SmartPhone", 
    description: "StreamVibe is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store" 
},
  { 
    images: { svg: "/Icons/tablet.svg" }, 
    name: "Tablet", 
    description: "StreamVibe is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store" },
  { 
    images: { svg: "/Icons/smartTv.svg" }, 
    name: "Smart TV", 
    description: "StreamVibe is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store" },
  { images: { svg: "/images/Laptops.svg" }, 
  name: "Laptops", 
  description: "StreamVibe is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store" 
},
  { images: { svg: "/Icons/GamingConsole.svg" }, 
  name: "Gaming Consoles", 
  description: "StreamVibe is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store" 
},
  { 
    images: { svg: "/Icons/Vrheadsets.svg" }, 
    name: "VR Headsets", 
    description: "StreamVibe is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store"
 },
];

export default function Services() {
  return (
    <div className="flex flex-col gap-10 px-4 sm:px-6 md:px-10">
      <div>
        <h1 className="text-3xl font-bold mb-2">
          We Provide you streaming experience across various devices.
        </h1>
        <p className="text-sm text-gray-500 whitespace-pre-line">
          {`With StreamVibe, you can enjoy your favorite movies and TV shows anytime, anywhere. Our platform is designed to be compatible with a wide range of 
devices, ensuring that you never miss a moment of entertainment.`}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Devices.map((item, index) => (
          <div key={index} className="p-2">
            <div className="relative rounded-xl border border-gray-800 bg-gradient-to-br from-[#0f0f0f] via-[#0f0f0f] to-[#1a0000] p-6 flex flex-col gap-6 hover:border-red-500/30 transition duration-300">
              <div className="flex gap-4 items-center">
                <img
                  className="p-4 rounded-xl bg-gray-900 w-16 h-16 sm:w-20 sm:h-20"
                  src={item.images.svg}
                  alt={item.name}
                />
                <span className="pt-2 text-lg font-semibold">{item.name}</span>
              </div>
              <p className="text-sm sm:text-sm md:text-base text-gray-400">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}