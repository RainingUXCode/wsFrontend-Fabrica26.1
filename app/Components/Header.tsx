import React from "react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <header className="relative w-full h-[640px] overflow-hidden bg-black border-b border-[#262626] flex flex-col items-center justify-end pb-[60px]">
      <div className="absolute inset-0 z-0">
        <Image
          src="/rick_morty.png"
          alt="Rick and Morty Portal Background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 w-full">
        <h1
          className="mb-2 tracking-tight drop-shadow-lg text-transparent bg-clip-text bg-gradient-to-r from-white to-[#B3FFB8]"
          style={{
            fontFamily: "sans-serif",
            fontSize: "72px",
            lineHeight: "1.1",
          }}
        >
          Character Finder
        </h1>

        <p
          className="text-[#ffffff] max-w-[700px] leading-relaxed drop-shadow-md"
          style={{
            fontFamily: 'var(--font-inter), "Inter", sans-serif',
            fontSize: "20px",
          }}
        >
          Explore the multiverse and discover information about all the
          characters from the series.
        </p>
      </div>
    </header>
  );
};

export default HeroSection;
