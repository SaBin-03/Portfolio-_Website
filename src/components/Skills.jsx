import React, { useRef } from "react";
import { skillsData } from "../constants/index.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Skills = () => {
  const boxes = useRef(null);
  const title = useRef(null);
  const levels = useRef([]);
  const level = useRef([]);

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.from(title.current, {
      y: -60,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: title.current,
        start: "top 65%",
      },
    });

    gsap.from(boxes.current, {
      y: -60,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: boxes.current,
        start: "top 65%",
      },
    });

    levels.current.forEach((el) => {
      const targetWidth = el.style.width;

      gsap.fromTo(
        el,
        { width: "0%" },
        {
          width: targetWidth,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        }
      );
    });

    level.current.forEach((el1) => {
      gsap.from(el1, {
        y: 40,
        opacity: 0,
        duration: 2,
        scrollTrigger: {
          trigger: el1,
          start: "top 95%"
        },
      });
    });
  }, []);

  return (
    <div id="skills" className="lg:h-full w-full">
      <div className="lg:h-full w-full flex justify-center items-center bg-black p-2">
        <div id="skillscard" className="lg:h-[95vh] lg:w-[75vw] w-full">
          <div className="h-[10%] w-full flex justify-center items-center ">
            <h2 ref={title} className="text-white lg:text-6xl text-4xl">
              Skill<span className="text-blue-300">s</span>
            </h2>
          </div>

          <div
            ref={boxes}
            className="lg:h-[90%] w-full p-7 grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-4 gap-5  place-items-center"
          >
            {skillsData.map((elem, index) => (
              <div
                key={index}
                id="skillsBox"
                className="h-[11vh] w-[90vw] lg:w-[90%] p-3  flex flex-col justify-center items-center rounded-md shadow-md"
              >
                <div className="h-[30%] w-full text-center">
                  <h3 className="text-white text-xl">{elem.name}</h3>
                </div>

                <div className="w-full h-[70%] flex justify-around items-center">
                  <i className={`${elem.iconClass} text-5xl ${elem.color}`}></i>

                  <div className="relative h-4 w-80 border-2 overflow-hidden rounded-full">
                    <div
                      ref={(el) => (levels.current[index] = el)}
                      className="absolute h-full rounded-full bg-blue-200"
                      style={{ width: elem.level }}
                    ></div>
                  </div>

                  <div>
                    <h5
                      ref={(el1) => (level.current[index] = el1)}
                      className="text-white"
                    >
                      {elem.level}
                    </h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
