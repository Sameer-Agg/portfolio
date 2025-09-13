import React from "react";
import { ButtonPrimary } from "./Button";

const Footer = () => {
  const sitemap = [
    {
      label: "Home",
      href: "#home",
    },
    {
      label: "About",
      href: "#about",
    },
    {
      label: "Work",
      href: "#work",
    },
    {
      label: "Contact me",
      href: "#contact",
    },
  ];

  const socials = [
    {
      label: "GitHub",
      href: "https://github.com/Sameer-Agg",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sameeragg/",
    },
    {
      label: "Twitter X",
      href: "https://x.com/Sameer2004ji",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/sameer_agg1/",
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="lg:grid lg:grid-cols-2">
          <div className="mb-10">
            <h2 className="reveal-up headline-1 mb-8 lg:max-w-[12ch]">Let&apos;s work together today!</h2>

            <ButtonPrimary
              href="mailto:sameeraggarwal2095@gmail.com"
              label="Start Project"
              icon="chevron_right"
              classes={
                "reveal-up h-11 bg-lime-400 text-zinc-950 hover:bg-lime-300 active:bg-lime-400"
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4 lg:pl-20">
            <div>
              <p className="mb-2 reveal-up">Sitemap</p>

              <ul>
                {sitemap.map(({ label, href }, key) => (
                  <li key={key}>
                    <a href={href} className="block text-sm text-zinc-400 py-1 transition-colors hover:text-zinc-200 reveal-up">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2 reveal-up">Socials</p>

              <ul>
                {socials.map(({ label, href }, key) => (
                  <li key={key}>
                    <a href={href} target="_blank" className="block text-sm text-zinc-400 py-1 transition-colors hover:text-zinc-200 reveal-up">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between  pt-10  mb-8">
          <a href="" className="reveal-up">
            <img src="./logo.svg" alt="logo" height={40} width={40} />
          </a>

          <p className="text-zinc-500 text-sm reveal-up"> &copy; 2025 <span className="text-zinc-200">Sameer Aggarwal</span></p>
        </div>
      </div>
    </section>
  );
};

export default Footer;
