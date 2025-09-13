import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP,ScrollTrigger);


const App = () => {


 
 useGSAP(() => {
  const elements = gsap.utils.toArray(".reveal-down");

  elements.forEach((el, i) => {
    gsap.fromTo(
      el,
      { y: -100, opacity: 0 }, // start above the screen
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        delay: i * 0.2, // stagger each element
      }
    );
  });
});


useGSAP(() => {
  const elements = gsap.utils.toArray(".reveal-right");

  elements.forEach((el,i) => {
    gsap.fromTo(
      el,
      { x: 100, opacity: 0 }, // start offscreen right
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        delay: i * 0.2,

      }
    );
  });
});

useGSAP((i) => {
  const elements = gsap.utils.toArray(".reveal-left");

  elements.forEach((el) => {
    gsap.fromTo(
      el,
      { x: -100, opacity: 0 }, // starting state
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        delay: i * 0.2,
      }
    );
  });
});


  useGSAP(()=>{
    const elements  = gsap.utils.toArray(".reveal-up")
    elements.forEach((e)=>{
      gsap.to(e,{
        scrollTrigger:{
          trigger:e,
          start:'-100 bottom',
          end:'bottom 80%',
          scrub:true,
        },
        y:0,
        opacity:1,
        duration:1,
        ease:'power2.out'
      })
    })
    
  })

  return (
    <ReactLenis root>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Contact />
        <Footer />
      </main>
    </ReactLenis>
  );
};

export default App;
