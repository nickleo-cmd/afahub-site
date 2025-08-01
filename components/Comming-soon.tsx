import React from "react";
import { VelocityScroll } from "./magicui/scroll-based-velocity";

const ComingSoon = () => {
  return (

      <div id="notify" className="relative flex w-full flex-col items-center justify-center overflow-hidden py-">
        <VelocityScroll defaultVelocity={2}>
          <span className=" bg-gradient-to-b from-green-pea-500 to-green-50/80 bg-clip-text text-5xl font-bold md:text-8xl md:font-semibold leading-none text-transparent">
            Coming Soon 
          </span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </VelocityScroll>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
      </div>

  );
};

export default ComingSoon;
