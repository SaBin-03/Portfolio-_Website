import React from "react";

const Marquee = () => {
  return (
    <div className="overflow-hidden whitespace-nowrap relative text-white">
      <div id="slider" className="inline-block ">
        <span className="text-7xl mx-4 uppercase">Connect With Me</span>
        <i class="ri-circle-fill"></i>
        <span className="text-7xl mx-4 uppercase">Lets Work Together </span>
      </div>
      <div id="slider" className="inline-block ">
        <i class="ri-circle-fill"></i>
        <span className="text-7xl mx-4 uppercase">Connect With Me</span>
        <i class="ri-circle-fill"></i>
        <span className="text-7xl mx-4 uppercase">Lets Work Together </span>
      </div>
    </div>
  );
};

export default Marquee;
