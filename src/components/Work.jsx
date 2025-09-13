import React from "react";
import PortfolioCard from "./PortfolioCard";

const Work = () => {
  const works = [
    {
      imgSrc: "./project-1.png",
      title: "Mern Food Ordering Site",
      tags: ["Auth", "Development"],
      projectLink: "https://effervescent-taiyaki-8e87ec.netlify.app/",
    },
    {
      imgSrc: "./project-2.png",
      title: "AI Resume Analyzer",
      tags: ["AI", "API","Gemini"],
      projectLink: "https://ai-resume-anayzer.netlify.app/",
    },
  ];

  return (
    <section className="section" id="work">
      <div className="container">
        <h2 className="headline-2 mb-8 reveal-up">My Portfolio Highlights</h2>

        <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
          {works.map(({ imgSrc, title, tags, projectLink }, key) => (
            <PortfolioCard
              key={key}
              imgSrc={imgSrc}
              title={title}
              tags={tags}
              projectLink={projectLink}
              classes={'reveal-up'}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
