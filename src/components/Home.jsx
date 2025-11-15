import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useEffect, useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

const Home = () => {
  const heroSectionRef = useRef(null);
  const hero = useRef(null);

  useGSAP(() => {
    const split = new SplitText(hero.current, { type: "chars" });

    gsap.fromTo(
      split.chars,
      { opacity: 0, x: 20 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.05,
        ease: "power1.inOut",
        repeatDelay: 0.3,
        delay:1
      }
    );

    gsap.from(heroSectionRef.current, {
      y: 40,
      opacity: 0,
      delay: 0.6,
      duration: 1,
    });
  });

  return (
    <div id="homeSection" className="h-screen w-full bg-black flex justify-center items-center relative">
      <div
        ref={heroSectionRef}
        className=" h-screen w-[90%] mt-4 flex justify-center items-center flex-col text-center"
      >
        <div className="h-20 w-20 mb-7 rounded-full overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src="src/assets/heroImg.jpg"
          />
        </div>
        <div className="mb-10">
          <h1 className="text-4xl text-white md:text-5xl lg:text-7xl">
            Hey! I’m Sabin, <br />
            <span ref={hero} className="text-blue-500">
              FullStack Developer
            </span>
          </h1>
          <p id="para1" className="text-white/70  md:text-xl lg:text-2xl mt-3 ">
            Just a guy who loves playing with code and making websites that
            actually look good.
          </p>
          <p id="para2" className="text-white/90 md:text-xl">
            Welcome to my little corner of the internet!{" "}
            <i className="ri-global-line"></i>
          </p>
        </div>
        <button className="border-2 px-3 rounded-full text-white md:text-[15px] lg:text-xl mb-5">
          Download CV <i className="ri-folder-download-line"></i>
        </button>
        <div className="flex justify-center items-center gap-2">
          <a href="/">
            <i className="ri-linkedin-box-fill text-blue-600 text-xl md:text-2xl"></i>
          </a>
          <a href="/">
            <i className="ri-github-fill text-white text-xl md:text-2xl"></i>
          </a>
          <a href="/">
            <i className="ri-facebook-circle-fill text-white text-xl md:text-2xl"></i>
          </a>
          <a href="/">
            <i className="ri-twitter-fill text-blue-600 text-xl md:text-2xl"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
