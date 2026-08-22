import { motion } from "framer-motion";
import { ArrowRight, Bookmark, Clock3, PenLine, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../Components/Button";
import heroImage from "../assets/download.png";

const stories = [
  { category: "Culture", title: "The small rituals that make a place feel like home", author: "Maya Carter", read: "6 min read", tone: "peach" },
  { category: "Ideas", title: "Stop chasing productivity. Start protecting attention.", author: "Theo Winters", read: "4 min read", tone: "lilac" },
  { category: "Travel", title: "A love letter to the long way around", author: "Nora Adams", read: "8 min read", tone: "sage" },
];

const riseIn = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <>
      <section className="hero page-width">
        <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.1 }} className="hero__copy">
          <motion.p variants={riseIn} className="eyebrow"><Sparkles size={15} /> A home for thoughtful writing</motion.p>
          <motion.h1 variants={riseIn}>Ideas worth <em>staying</em> with.</motion.h1>
          <motion.p variants={riseIn} className="hero__intro">Read slow, think deeply, and share what moves you. Blogify is where fresh perspectives find their people.</motion.p>
          <motion.div variants={riseIn} className="hero__actions">
            <Button as={Link} to="/register" title="Start your story" />
            <a className="text-action" href="#stories">Explore stories <ArrowRight size={17} /></a>
          </motion.div>
          <motion.div variants={riseIn} className="hero__proof">
            <div className="avatar-stack"><span>J</span><span>A</span><span>L</span><span>+</span></div>
            <p><strong>12,000+ readers</strong><br />finding ideas they love</p>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-art__halo" />
          <img src={heroImage} alt="A person writing in a notebook" />
          <motion.div className="floating-note floating-note--top" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <PenLine size={17} /><span>Write freely</span>
          </motion.div>
          <motion.div className="floating-note floating-note--bottom" animate={{ y: [0, 8, 0] }} transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}>
            <Bookmark size={16} /><span>Save what matters</span>
          </motion.div>
        </motion.div>
      </section>

      <section id="stories" className="story-section page-width">
        <div className="section-heading">
          <div><p className="eyebrow">Fresh from the community</p><h2>Made to make you pause.</h2></div>
          <Link to="/register" className="text-action">See all stories <ArrowRight size={17} /></Link>
        </div>
        <div className="story-grid">
          {stories.map((story, index) => (
            <motion.article
              key={story.title}
              className="story-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ y: -7 }}
            >
              <div className={`story-card__art story-card__art--${story.tone}`}><span>0{index + 1}</span></div>
              <div className="story-card__body">
                <div className="story-card__meta"><span>{story.category}</span><span><Clock3 size={14} />{story.read}</span></div>
                <h3>{story.title}</h3>
                <div className="story-card__author"><span className="mini-avatar">{story.author[0]}</span>{story.author}
                <Link to="/login" className="flex items-center">
  <ArrowRight size={17} />
</Link></div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="quote-band">
        <div className="page-width quote-band__inner">
          <p>“The best ideas arrive when we make room to listen.”</p>
          <span>— A quiet corner of the internet</span>
        </div>
      </section>

      <section className="join-section page-width">
        <div><p className="eyebrow">Your voice belongs here</p><h2>Have something<br /><em>worth sharing?</em></h2></div>
        <Button as={Link} to="/register" title="Create your space" />
      </section>
    </>
  );
}
