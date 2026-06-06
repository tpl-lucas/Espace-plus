import React from "react";
import SpaceContent from "./sub/SpaceContent";

const Space = () => {
  return (
    <div className="">
      <video
        autoPlay
        muted
        loop
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="/space.mp4" type="video/mp4" />
      </video>

      <div className="relative z-1"></div>
        <SpaceContent />
      
    </div>
  );
};

export default Space;