
import React from 'react'
import { ButtonOutline, ButtonPrimary } from './Button'
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <section id='home' className=" pt-28 lg:pt-36 ">
        <div className="container items-center  lg:grid lg:grid-cols-2 lg:gap-10">

        <div>
            <div className=" flex items-center gap-3 ">
                <figure className="reveal-left img-box w-9 h-9 rounded-lg ">
                    <img src="./avatar-1.jpg" width={30} height={30}  alt="Sameer Aggarwal" className='img-cover ' />
                  
                </figure>

                <div className="reveal-left flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide">
                    <span className='relative w-2 h-2 rounded-full bg-emerald-400'>
                        <span className="absolute rounded-full bg-emerald-400 inset-0 animate-ping"></span>
                    </span>

                    Available for work
                </div>
            </div>

            <h2 className='headline-1 max-w-[15ch] sm:max-w-[20ch] lg:max-w-[15ch mt-5 mb-8 lg:mb-10] reveal-left'>
                Building Scalable Modern Websites for the Future
            </h2>

            <div className="reveal-left flex items-center gap-3 ">
                <a href="https://drive.google.com/file/d/17kRMiV8b72ZCLGtKjfcoNLFvMTrJunO0/view?usp=drive_link" target='_blank'><ButtonPrimary label='Download Resume' icon='download'/></a>
                <ButtonOutline  href="#about" label="scroll down" icon='arrow_downward'/> 
            </div>
        </div>

        <div className="  hidden lg:block flex justify-center items-center">
               <div className="  rounded-2xl overflow-hidden" style={{ width: '100%', height: '100vh' }}>
   <Spline scene="https://prod.spline.design/8nDGZgXfiLNM8EVI/scene.splinecode" style={{ width: '100%', height: '100%' }} />
</div>

        </div>

        </div>
    </section>
  )
}

export default Hero