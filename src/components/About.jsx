import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);

const About = () => {

  const imgRef = useRef(null)
  const aboutRef = useRef(null)
  const hero1 = useRef(null)
  const para = useRef(null)

  useGSAP(()=>{
    const split = new SplitText(hero1.current, { type: "chars" });
    const split1 = new SplitText(para.current, { type: "chars" });

    gsap.fromTo(
      split.chars,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        ease: "power1.inOut",
        repeatDelay: 0.3,
        delay:0.5,
        scrollTrigger:{
          trigger:hero1.current,
          start:"top 90%"
        
        }
      }
    );
    gsap.fromTo(
      split1.chars,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.004,
        ease: "power1.inOut",
        repeatDelay: 0.3,
        // delay:0.8,
        scrollTrigger:{
          trigger:para.current,
          start:"top 80%"
        
        }
      }
    );

    gsap.from(imgRef.current,{
      x:-100,
      duration:1,
      opacity:0,
      scrollTrigger:{
        trigger:imgRef.current,
        start:"top 70%"
      }
      
    })
  })

  return (
    <div id="about" className="h-screen w-full  flex justify-center items-center bg-black">
      <div className="h-screen w-[80%]  flex justify-center items-center p-5 flex-col md:flex-row">
        <div ref={imgRef} className="h-[40vh] md:h-[70vh] md:w-1/3 lg:mr-3 overflow-hidden rounded-2xl">
          <img
            
            className="object-cover h-full w-full "
            src="src/assets/aboutImg.jpg"
            alt=""
          />
        </div>
        <div ref={aboutRef} className="md:h-[70vh] md:w-2/3 rounded-2xl flex justify-center items-center flex-col p-4">
          <h1 ref={hero1} className=" text-3xl md:text-6xl mb-4 text-white">
            About <span className="text-blue-600">Me</span>
          </h1>
          <p ref={para} className="text-[18px] lg:text-[23px] md:text-xl text-white mt-4">
            Hey there! I’m Sabin a passionate FullStack developer who loves
            turning ideas into clean, interactive, and visually appealing web
            experiences. I enjoy experimenting with new technologies, building
            side projects, and constantly improving my skills in modern web
            development.
          </p>
        <div className="mt-3">
          <button className="text-white border-2 rounded-full px-4 mr-2 lg:text-2xl md:text-xl hover:bg-blue-400 transition-all duration-500 cursor-pointer">LinkdeIn <i class="ri-arrow-right-up-long-fill"></i></button>
          <button className="text-white border-2 rounded-full px-4 mr-2 lg:text-2xl md:text-xl cursor-pointer hover:bg-green-400 transition-all duration-500">Github <i class="ri-arrow-right-up-long-fill"></i></button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default About;
