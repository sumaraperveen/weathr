"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
      {/* Weather text */}
      <div className="max-w-md text-center md:text-left">
        <h2 className="text-2xl font-bold mb-4">Today's Weather Update</h2>
        <p className="mb-2">
          The weather is mostly sunny with light clouds. 
        </p>
        <p className="mb-2">
          Temperature: 26°C | Humidity: 60% | Wind: 12 km/h
        </p>
        <p>
          Stay hydrated and don’t forget your sunglasses if you go outside!
        </p>
      </div>

      {/* Two images on the side */}
      <div className="flex flex-col gap-4">
        <img
          src="/ef.jpeg"
          alt="Sunny weather"
          className="w-32 h-32 mx-auto"
        />
        <img
          src="/er.jpeg"
          alt="Cloudy weather"
          className="w-32 h-32 mx-auto"
        />
      </div>
    </div>
  );
};

export default Home;
