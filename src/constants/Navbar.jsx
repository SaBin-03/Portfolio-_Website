import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { X } from "lucide-react";
import React, { useRef, useState } from "react";
import "remixicon/fonts/remixicon.css";

const Navbar = () => {
  const menuRef = useRef(null);
  const [menuOpen, setmenuOpen] = useState(false);
  const navBarRef = useRef(null);

  const getMenu = () => {
    if (!menuOpen) {
      gsap.to(menuRef.current, {
        top: 0,
        duration: 0.7,
      });
    } else {
      gsap.to(menuRef.current, {
        top: -400,
        duration: 0.7,
      });
    }
    setmenuOpen(!menuOpen);
  };

  useGSAP(() => {
    gsap.from(navBarRef.current, {
      y: 40,
      opacity: 0,
      delay: 0.3,
      duration: 1,
    });
  });

  return (
    <div className="h-20 w-full flex justify-center items-center absolute top-0 z-10  ">
      <div
        ref={navBarRef}
        id="fontnav"
        className="flex justify-between p-2 items-center  w-[70%] rounded-full relative"
      >
        <div className="flex justify-center items-center">
          <img className="h-10 w-10 " src="logo.png" alt="" />
          <h2 className="text-white  md:text-xl">SaBin</h2>
        </div>
        <div>
          <i onClick={getMenu} className="md:hidden ri-menu-3-line"></i>
          <ul
            id="menu"
            ref={menuRef}
            className="md:flex md:top-5 md:right-3 gap-3.5 items-center text-white absolute right-0 -top-50 text-3xl md:text-[18px] "
          >
            <X
              onClick={getMenu}
              size={24}
              className="absolute right-0 md:hidden"
            />
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
