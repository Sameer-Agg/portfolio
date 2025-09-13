import React from 'react'

const About = () => {

    const aboutItems = [
  {
    label: 'Project done',
    number: 10
}
//   ,{
//     label: 'Years of experience',
//     number: 15
//   }
];

  return (
    <section id='about' className='section'>
        <div className="container ">
            <div className="bg-zinc-800/50 p-7 rounded-2xl md:p-12 reveal-up">
                <p className='text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[60ch]'>
                    Welcome! I&apos;m Sameer, A full-stack MERN developer with a passion for crafting responsive, scalable, and impactful applications. Blending creativity with technical expertise, I transform complex ideas into seamless digital solutions that excel in functionality, performance, and user experience.
                </p>

                <div className="flex flex-wrap items-center gap-4 md:gap-7">
                    {
                        aboutItems.map(({label , number}, key ) =>(
                            <div key={key} >
                                <div className="flex items-center md:mb-2">
                                    <span className='text-2xl font-semibold md:text-4xl'>{number}</span>
                                    <span className='text-lime-400 font-semibold md:text-3xl'>+</span>
                                </div>

                                <p className="text-sm text-zinc-400">{label}</p>
                            </div>
                        ))
                    }

                    <img src="./logo.svg" className='ml-auto md:w-[40px] md:h-[40px] ' width={30} height={30} alt="logo" />
                </div>
            </div>
        </div>
    </section>
  )
}

export default About