import React from 'react';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';

const AdditionalSections = () => {
  const { experience, settings } = usePortfolioData();
  const resume = settings.hero.resumeLink;

  return <>
    {experience.length > 0 && <section id="experience"><div className="container"><h2 className="section-title">Experience</h2><div className="timeline-grid">{experience.map(item => <article className="timeline-item" key={item.id}><span>{item.startDate || item.date}</span><div><h3>{item.role || item.title}</h3><strong>{item.company}</strong><p>{item.description}</p></div></article>)}</div></div></section>}
    {resume && resume !== '#' && <section id="resume"><div className="container resume-band"><BriefcaseBusiness size={28} aria-hidden="true" /><div><h2>Resume</h2><p>Explore my experience, projects, and technical focus.</p></div><a className="btn-primary" href={resume} target="_blank" rel="noreferrer">Open resume <ArrowUpRight size={18} aria-hidden="true" /></a></div></section>}
  </>;
};

export default AdditionalSections;