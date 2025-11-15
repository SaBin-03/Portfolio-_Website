import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import Marquee from "../constants/Marquee";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  
  const imgRef = useRef(null)
  const contactRef = useRef(null)

  useGSAP(()=>{
    gsap.from(imgRef.current,{
      x:100,
      opacity:0,
      duration:1,
      scrollTrigger:{
        trigger:imgRef.current,
        start:"top 70%"
      }
    })
    gsap.from(contactRef.current,{
      x:-100,
      opacity:0,
      duration:1,
      scrollTrigger:{
        trigger:contactRef.current,
        start:"top 70%"
      }
    })
  })

  return (
    <div>
      <div id="marqueeBox" className="h-[11vh] w-full bg-black relative">
        <Marquee />
      </div>
      <div id="contact" className="h-screen w-full bg-black flex justify-center items-center">
      <div className="h-screen md:w-[80%]  p-3 flex justify-center items-center md:flex-row flex-col-reverse">
        <div ref={contactRef} className="h-[80%] lg:w-2/3 w-full md:p-3 flex justify-center items-center flex-col">
          <div className="h-50 md:w-[90%] w-full flex justify-center items-center flex-col">
            <input className="h-1/2 w-full  p-3 text-white border-2 rounded-2xl text-xl" type="text" placeholder="First Name" />
            <input className="h-1/2 w-full mt-2 p-3 text-white border-2 rounded-2xl text-xl" type="text" placeholder="Last Name" />
          </div>
          <div className="h-70 md:w-[90%] w-full flex justify-center items-center flex-col mt-2 ">
            <input className="h-1/2 w-full p-3 text-white border-2 rounded-2xl text-xl" type="email" placeholder="Enter your email" />
            <textarea className="h-1/2 w-full p-3 text-white border-2 mt-2 rounded-2xl text-xl" placeholder="What can i do for you?"></textarea>
          </div>
          <button className="text-white bg-green-800 mt-2 text-2xl px-4 rounded-full cursor-pointer">Submit</button>
        </div>
        <div ref={imgRef} className="h-[40%] lg:w-1/3 overflow-hidden  ml-2">
          <img
            className="h-full w-full object-contain rounded-2xl"
            src="https://www.ellejayathome.com/wp-content/uploads/2021/07/Contact-Me-1.png"
            alt=""
          />
        </div>
      </div>
    </div>
    </div>
  );
};

export default Contact;
