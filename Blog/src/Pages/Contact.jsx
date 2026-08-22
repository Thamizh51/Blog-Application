import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "../Components/Button";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const sendMessage = (event) => { event.preventDefault(); setSent(true); };

  return (
    <section className="contact-page page-width">
      <div className="contact-intro">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>Let’s talk</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>A good conversation<br />starts with <em>hello.</em></motion.h1>
        <p>Questions, ideas, or just a note from the other side of the screen—we would love to hear it.</p>
        <div className="contact-options"><div><Mail size={19} /><span><strong>Email us</strong>hello@blogify.com</span></div><div><MessageCircle size={19} /><span><strong>Response time</strong>Usually within 2 days</span></div></div>
      </div>
      <motion.form className="contact-form" onSubmit={sendMessage} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
        {sent ? <div className="form-success"><span><Check size={26} /></span><h2>Message received.</h2><p>Thanks for taking the time to write. We’ll get back to you soon.</p><button type="button" className="text-action" onClick={() => setSent(false)}>Send another note</button></div> : <><div className="form-heading"><span className="form-icon"><Send size={19} /></span><div><h2>Drop us a line</h2><p>We read every message.</p></div></div><label>Your name<input required name="name" placeholder="How should we call you?" /></label><label>Email address<input required name="email" type="email" placeholder="you@example.com" /></label><label>What’s on your mind?<textarea required name="message" placeholder="Tell us a little more..." rows="5" /></label><Button title="Send message" type="submit" /></>}
      </motion.form>
    </section>
  );
}
