import React from "react";
import propTypes from "prop-types";

const SkillCard = ({ imgSrc, label, desc, classes }) => {
  return (
    <div className={' rounded-2xl p-3 hover:bg-zinc-800 transition-colors group flex items-center gap-3 ring-2 ring-inset ring-zinc-50/10  '+classes}>
        <figure className="bg-zinc-700/50 rounded-b-lg overflow-hidden w-12 h-12 p-2 group-hover:bg-zinc-900 transition-colors">
            <img src={imgSrc} width={32} height={32} className="" alt={label} />
        </figure>

        <div>
            <h3>{label}</h3>
            <p className="text-zinc-400 text-sm">{desc}</p>
        </div>
    </div>
  )
};


SkillCard.prototype={
    imgSrc:propTypes.string.isRequired,
    label:propTypes.string.isRequired,
    desc:propTypes.string.isRequired,
    classes:propTypes.string.isRequired

}

export default SkillCard;
