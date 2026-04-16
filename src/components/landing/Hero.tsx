import React from "react";
import { HeroHighlight } from "../ui/hero-highlight";
import ModelViewer from "../kanku3d/model";

type Props = {};

const Hero = (props: Props) => {
  return (
    <section className="relative flex h-screen w-screen items-center justify-center overflow-hidden">
      {/* Dotted BG */}
      <HeroHighlight>
        <div className="relative flex h-full w-full flex-col items-center justify-center px-6 lg:flex-row">
          {/* "Kyokushin" Text on Left */}
          <h1 className="text-center text-[36px] font-bold uppercase tracking-wide text-white lg:absolute lg:left-[10%] lg:top-1/2 lg:-translate-y-1/2 lg:text-[64px] lg:scale-y-150">
            Kyokushin
          </h1>

          {/* Model Viewer */}
          <div className="flex items-center justify-center w-240 h-240 max-lg:hidden">
            <ModelViewer />
          </div>

          {/* "Bangladesh" Text on Right */}
          <h1 className="text-center text-[36px] font-bold uppercase text-white lg:absolute lg:right-[10%] lg:top-1/2 lg:-translate-y-1/2 lg:text-[64px] lg:scale-y-150">
            Bangladesh
          </h1>

          {/* Button centered at the bottom */}
          <button className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 p-0.75">
            <div className="absolute inset-0 rounded-lg bg-linear-to-r from-rose-800 to-gray-200" />
            <div className="px-9 py-2 bg-black rounded-[6px] relative group transition duration-200 text-white hover:text-black hover:bg-transparent font-bold">
              Join Us Now!
            </div>
          </button>
        </div>
      </HeroHighlight>
    </section>
  );
};

export default Hero;
