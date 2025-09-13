import React, { useState } from "react";
import Navbar from "./Navbar";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from "@mui/icons-material/Close";
const Header = () => {

  const [navOpen,SetNavOpen]= useState(false)

  return (
    <header className="fixed  top-0 left-0 w-full h-20 flex items-center z-40 bg-gradient-to-b from-zinc-900 to-zinc-900/0">
      <div className="max-w-screen-2xl w-full mx-auto px-4 flex justify-between items-center md:px-6 ">
        {/* */}
        <h1>
          <a href="" className="logo ">
            <img src="./logo.svg" className="reveal-down" alt="logo" height={40} width={40} />
          </a>
        </h1>

        <div className="reveal-down relative md:justify-self-center">
          <button className=" menu-btn md:hidden   " onClick={()=>SetNavOpen((prev)=>!prev)}>
            <span className="material-symbols-rounded ">{navOpen?<CloseIcon  />:<MenuIcon />}</span>
          </button>
          <Navbar navOpen={navOpen}/>
        </div>

      <a href="#contact"
      className="reveal-down max-md:hidden md:justify-self-end max-w-max h-9 flex items-center gap-2 px-4 rounded-xl font-medium text-sm ring-1  ring-zinc-50/5  ring-inset transition-[background-color]  btn-secondary   ">
        
        Contact Me
      </a>

      </div>
    </header>
  );
};

export default Header;
