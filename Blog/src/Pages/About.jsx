import { motion } from "framer-motion";
import { BookOpen, Heart, Lightbulb, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../Components/Button";

const values = [
  { icon: Heart, title: "Human first", text: "We make space for the messy, personal, wonderfully human side of every story." },
  { icon: Lightbulb, title: "Curiosity always", text: "The best conversations begin with a generous question and an open mind." },
  { icon: BookOpen, title: "Words that last", text: "We value careful thought over quick takes, and substance over noise." },
];

export default function About() {
  return (
    <>
      <section className="inner-hero page-width about-hero">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>Our little corner</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>A place for words<br />with <em>weight.</em></motion.h1>
        <motion.p className="inner-hero__intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>Blogify began with a simple feeling: the internet could use more room to think out loud.</motion.p>
      </section>

      <section className="about-story page-width">
        <div className="about-story__visual"><span className="about-story__scribble">ideas<br />connect<br />us</span><div className="about-story__sun" /></div>
        <div className="about-story__copy">
          <p className="eyebrow">Since 2024</p>
          <h2>Good writing changes the way we see.</h2>
          <p>We built Blogify for writers who notice things, and readers who want to be surprised. It is a warm, considered space to share an observation, a lesson, a question—or simply a beautiful sentence.</p>
          <p>There are no algorithms yelling for your attention here. Just people, ideas, and the pleasure of a story well told.</p>
        </div>
      </section>

      <section className="values-section page-width">
        <div className="section-heading"><div><p className="eyebrow">What guides us</p><h2>The things we keep close.</h2></div></div>
        <div className="values-grid">
          {values.map(({ icon: Icon, title, text }, index) => (
            <motion.div className="value-card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <span className="value-card__icon"><Icon size={23} /></span><h3>{title}</h3><p>{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="community-band"><div className="page-width community-band__inner"><UsersRound size={36} /><div><p className="eyebrow">Growing together</p><h2>12,000 readers. One shared curiosity.</h2></div><Button as={Link} to="/register" title="Join Blogify" variant="light" /></div></section>
    </>
  );
}
