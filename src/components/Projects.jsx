import React, { useRef } from "react";
import { projectsData } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const navigate = useNavigate();
  const titleRef = useRef(null);
  const projectsBoxRef = useRef(null);

  useGSAP(() => {
    gsap.from(titleRef.current, {
      y: 20,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 50%",
      },
    });
    gsap.from(projectsBoxRef.current, {
      y: -30,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: projectsBoxRef.current,
        start: "top 50%",
      },
      ease: "power3.out",
    });
  });

  return (
    <div
      id="projects"
      className="md:h-screen w-full  flex justify-center items-center bg-black"
    >
      <div className="md:h-screen w-[80%] md:p-10">
        <div className=" w-full flex justify-center items-center ">
          <h2 ref={titleRef} className="text-6xl text-white">
            Project<span className="text-blue-500">s</span>
          </h2>
        </div>
        <div
          ref={projectsBoxRef}
          id="projectsBox"
          className=" md:h-[90%] w-full flex justify-center items-center flex-col md:flex-row gap-3.5 md:p-2"
        >
          {projectsData.map((elem) => {
            return (
              <div className="h-[60vh] md:w-1/3 rounded-2xl p-4 lg:h-[75vh] border-2 border-gray-500">
                <div className="h-[50%] w-full overflow-hidden rounded-2xl">
                  <img
                    id="cardimg"
                    className="h-full w-full object-cover"
                    src={elem.image}
                  />
                </div>
                <h2 className="text-xl md:text-3xl font-semibold text-center text-white">
                  {elem.title}
                </h2>
                <p className="text-[15px] md:text-xl text-white/70 lg:text-[18px]">
                  {" "}
                  {elem.description}
                </p>
                <div className="flex justify-between items-center ">
                  <div className="mt-6">
                    <h3 className="text-xl text-white">Tech Stack</h3>
                    <button className="text-white border-2 px-2 mt-2 rounded-full">
                      {elem.techStack[0]}
                    </button>
                    <button className="text-white border-2 px-2 mt-2 rounded-full">
                      {elem.techStack[1]}
                    </button>
                    <button className="text-white border-2 px-2 mt-2 rounded-full">
                      {elem.techStack[2]}
                    </button>
                  </div>
                  <div className="w-[60px] h-full mt-10 cursor-pointer">
                    <i className="ri-github-fill text-[24px] text-white"></i>
                    <i className="ri-arrow-right-up-fill text-white"></i>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center items-center mb-3">
          <button
            onClick={() => navigate("/projectsdetail")}
            className="bg-blue-500 px-3 py-2 rounded-full text-white cursor-pointer"
          >
            Explore More <i class="ri-arrow-right-up-long-fill"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Projects;
