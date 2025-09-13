import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";


const Navbar = ({ navOpen }) => {
  const lastActiveLink = useRef();

  const initActiveBox = ()=>{

    activebox.current.style.top=lastActiveLink.current.offsetTop+'px';
    activebox.current.style.height=lastActiveLink.current.offsetHeight+'px';
    activebox.current.style.width=lastActiveLink.current.offsetWidth+'px';
    activebox.current.style.left=lastActiveLink.current.offsetLeft+'px';
    
  }

  const activeCurrent = (e)=>{
    lastActiveLink.current?.classList.remove('active')
    e.target.classList.add('active')

    lastActiveLink.current=e.target;
    activebox.current.style.top=e.target.offsetTop+'px';
    activebox.current.style.height=e.target.offsetHeight+'px';
    activebox.current.style.width=e.target.offsetWidth+'px';
    activebox.current.style.left=e.target.offsetLeft+'px';
  }

  useEffect(initActiveBox,[])


  let isMobile = window.innerWidth < 768;
  
  const navItems = [
      {
          label: "Home",
          link: "#home",
          className: "nav-link active",
          ref: lastActiveLink,
        },
        {
            label: "About",
            link: "#about",
            className: "nav-link",
        },
        {
            label: "Work",
            link: "#work",
            className: "nav-link",
        },
        {
            label: "Contact",
            link: "#contact",
            className: ` ${isMobile?'nav-link':'md:hidden'} `,
        },
    ];
    
    window.addEventListener('resize',initActiveBox);
  const activebox = useRef()
  return (
    <nav className={`navbar ${navOpen ? 'active' : ''}`}>
      {navItems.map(({ label, link, className, ref }, key) => (
        <a
          href={link}
          className={className}
          ref={ref}
          key={key}
          onClick={activeCurrent}
        >{label}</a>
      ))}

      <div className="active-box"
      ref={activebox}></div>
    </nav>
  );
};

Navbar.propTypes={
    navOpen:PropTypes.bool.isRequired
}

export default Navbar;
