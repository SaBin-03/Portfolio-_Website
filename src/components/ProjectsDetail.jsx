import React, { useRef } from "react";
import { projectsData2 } from "../constants/index";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ProjectsDetail = () => {

    const projectsBoxRef1 = useRef(null)

  useGSAP(() => {
    gsap.from(projectsBoxRef1.current, {
      y: 60,
      opacity: 0,
      duration: 3,
      ease: "power3.out",
    });
  });

  return (
    <div className=" w-full overflow-hidden">
      <div className="h-screen w-full  flex justify-center items-center">
        <div className="h-full lg:h-[90%] w-[90%]  flex justify-between items-end">
          <div ref={projectsBoxRef1} className="h-[90%] w-full p-3 lg:p-0  grid grid-cols-1 gap-5 lg:grid-cols-3 lg:grid-rows-2 place-items-center">
            {projectsData2.map((elem) => (
              <div className="h-[40vh] w-[95%] rounded-2xl flex justify-center items-start flex-col">
                <div className="h-[40%] w-[80%] overflow-hidden rounded-2xl">
                  <img
                    id="cardimg"
                    className="h-full w-full object-cover "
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
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsDetail;
