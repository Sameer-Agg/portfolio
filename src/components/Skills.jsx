import React from 'react'
import SkillCard from './SkillCard';

const Skills = () => {

    const skillItem = [
  {
    imgSrc: './figma.svg',
    label: 'Figma',
    desc: 'Design tool'
  },
  {
    imgSrc: './css3.svg',
    label: 'CSS',
    desc: 'User Interface'
  },
  {
    imgSrc: './javascript.svg',
    label: 'JavaScript',
    desc: 'Interaction'
  },
  {
    imgSrc: './nodejs.svg',
    label: 'NodeJS',
    desc: 'Web Server'
  },
  {
    imgSrc: './expressjs.svg',
    label: 'ExpressJS',
    desc: 'Node Framework'
  },
  {
    imgSrc: './mongodb.svg',
    label: 'MongoDB',
    desc: 'Database'
  },
  {
    imgSrc: './react.svg',
    label: 'React',
    desc: 'Framework'
  },
  {
    imgSrc: './tailwindcss.svg',
    label: 'TailwindCSS',
    desc: 'User Interface'
  },
];

  return (
   <section className='section'>
    <div className="container">
        <h2 className="headline-2 reveal-up">Essential Tools I use</h2>
        <p className='text-zinc-400 mt-3 mb-8 max-w-[50ch] reveal-up'>Explore the versatile tools and technologies I leverage to build dynamic, scalable, and user-focused web applications.</p>

        <div className='grid gap-3 grid-cols-[repeat(auto-fill,_minmax(250px,_1fr))]'>
            {
                skillItem.map(({imgSrc , label , desc},key)=>(
                    <SkillCard imgSrc={imgSrc} label={label} key={key} desc={desc} classes=' reveal-up'/>
                ))
            }
        </div>
    </div>
   </section>
  )
}

export default Skills