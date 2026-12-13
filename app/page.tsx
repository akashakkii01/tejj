"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Check, Heart, X } from "lucide-react";
import "./world-four-hero.css";

const keepsakes = [
  ["SAFETY", "You deserve to feel safe.", "Harassment, intimidation and violence are never a woman's fault. She should not have to shrink her life, stay silent or carry the responsibility for someone else's behaviour."],
  ["TO BE HEARD", "Fear should never silence a voice.", "Women deserve to be listened to and taken seriously. Their experiences should not be dismissed, minimised or turned into arguments about whether they are allowed to feel afraid."],
  ["DIGNITY", "Respect is not conditional.", "A woman's clothes, choices, relationships, work or independence never decide whether she deserves respect. Her dignity is not something she has to prove."],
  ["FREEDOM", "A life that belongs to you.", "The freedom to study, work, travel, say no, change direction and make decisions should not come with fear or an apology."],
  ["SOLIDARITY", "No one should have to stand alone.", "Listening, believing, supporting and making room for one another can help create the kinder, safer world women deserve."]
];

const noteText = "I wanted this part of the Dreamverse to be about more than admiration. I wanted to make room for the things you care about: a woman's right to feel safe, to be heard, to make her own choices and to live with dignity. Harassment, disrespect and violence are never something women should have to plan their lives around, and the responsibility never belongs to the person experiencing them. I also hope you remember that your strength does not cancel out your softer side. On days when things feel heavy, or even when your body is hurting, you deserve patience and care. You can take your time with trust, keep your boundaries and choose what feels right for you. You do not have to prove anything to deserve kindness. I hope the world meets you with more gentleness, and that it always leaves room for the things that make you smile — a little adventure, a song you love, a mountain view, and your own kind of hero courage. This is simply a small world made with care, from details I remembered. ♡";

export default function WorldFour() {
  const [openKeep, setOpenKeep] = useState(-1);
  const [personalNote, setPersonalNote] = useState(false);
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.25 });

  const copyNote = async () => {
    try {
      await navigator.clipboard.writeText(noteText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="w4-ref" id="top">
      <motion.div className="w4-ref-reading-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <section className="w4-ref-portrait w4-ref-chapter05" id="portrait">
        <div className="w4-ref-atmosphere-petals" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ "--petal": i } as React.CSSProperties} />)}</div>
        <div className="w4-ref-chapter05-inner">
          <div className="w4-ref-section-label"><span>05</span> / WHAT SHE STANDS FOR</div>
          <div className="w4-ref-chapter05-heading">
            <p className="w4-ref-overline">THE CONVICTIONS THAT MAKE HER, HER</p>
            <h2>She knows<br /><em>what matters.</em></h2>
            <p>There is strength in having your own mind, speaking honestly and refusing to become smaller just to make life easier for everyone else. The things you believe in deserve room to be heard.</p>
          </div>
          <div className="w4-ref-chapter05-scenes">
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }}>
              <span>01 / HER VOICE</span><h3>Say what<br /><em>you believe.</em></h3>
              <p>Your opinions matter. You can question, disagree, set a boundary and change your mind. You never need to apologise for having a voice of your own.</p><b>↗</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .12 }}>
              <span>02 / SOLIDARITY</span><h3>Stand beside<br /><em>one another.</em></h3>
              <p>Believing women, listening without dismissing them and making space for their choices are meaningful acts. Support should be more than words; it should show up.</p><b>✧</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .24 }}>
              <span>03 / HER OWN DIRECTION</span><h3>Never ask<br /><em>permission to be you.</em></h3>
              <p>Your choices, ambitions and boundaries belong to you. You deserve respect without having to earn it by being agreeable, quiet or convenient.</p><b>✦</b>
            </motion.article>
          </div>
          <div className="w4-ref-memory-ribbon"><span>HER VOICE MATTERS</span><i>✦</i><span>WOMEN STAND TOGETHER</span><i>✦</i><span>FREEDOM & DIGNITY</span></div>
          <p className="w4-ref-chapter05-foot">NOT A DEFINITION OF HER — JUST ROOM FOR WHAT MATTERS TO HER.</p>
        </div>
      </section>

      <section className="w4-ref-keep w4-ref-chapter06" id="keep">
        <div className="w4-ref-chapter06-inner">
          <div className="w4-ref-chapter06-glimmer" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div className="w4-ref-section-label"><span>06</span> / THE WORLD SHOULD BE KINDER</div>
          <p className="w4-ref-overline">SAFETY IS NOT TOO MUCH TO ASK</p>
          <h2>A world<br /><em>without fear.</em></h2>
          <p className="w4-ref-chapter06-intro">Women should be able to move through ordinary days without planning around harassment, intimidation or the possibility of violence. Safety, dignity and freedom should never feel like privileges.</p>
          <div className="w4-ref-keepsake-list">
            {keepsakes.map((item, i) => (
              <button key={item[0]} className={openKeep === i ? "active" : ""} onClick={() => setOpenKeep(openKeep === i ? -1 : i)} aria-expanded={openKeep === i}>
                <span className="w4-ref-keepsake-number">0{i + 1}</span>
                <span className="w4-ref-keepsake-copy"><small>{item[0]}</small><b>{item[1]}</b>
                  <AnimatePresence initial={false}>{openKeep === i && <motion.em initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .25 }}>{item[2]}</motion.em>}</AnimatePresence>
                </span>
                <i>{openKeep === i ? "−" : "＋"}</i>
              </button>
            ))}
          </div>
          <div className="w4-ref-chapter06-postcard"><span>THE WORLD WE SHOULD KEEP WORKING TOWARDS</span><strong>A world where no woman has to trade her freedom for safety, or her voice for acceptance.</strong><small>SAFETY IS A RIGHT. DIGNITY IS A RIGHT. FREEDOM IS A RIGHT.</small></div>
        </div>
      </section>

      <section className="w4-ref-finale w4-ref-chapter07" id="finale">
        <div className="w4-ref-chapter07-glow" aria-hidden="true" />
        <div className="w4-ref-finale-stars" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ "--star": i } as React.CSSProperties} />)}</div>
        <div className="w4-ref-section-label"><span>07</span> / BEHIND THE STRONG HEART</div>
        <div className="w4-ref-final-content">
          <span className="w4-ref-final-mark">✦</span>
          <p className="w4-ref-overline">STRENGTH AND SOFTNESS CAN LIVE TOGETHER</p>
          <h2>Even strong hearts<br /><em>need somewhere to rest.</em></h2>
          <p>You do not have to be fearless every day. You are allowed to have difficult days, to feel uncertain, to need reassurance and to take your time. Being strong does not mean pretending that nothing hurts.</p>
          <p>Even when a day is physically difficult, you deserve patience and gentleness. You do not owe anyone trust before it feels safe, and you never have to rush your heart to meet somebody else&apos;s expectations. I hope the people around you make it easier to be yourself — strong when you feel strong, soft when you need softness. And I hope life keeps its little wonders: a mountain somewhere ahead, a song that finds you at the right time, and a little Captain America courage when you need it.</p>
          <button onClick={() => { setCopied(false); setPersonalNote(true); }}>OPEN YOUR LITTLE NOTE <span><Heart size={16} /></span></button>
        </div>
        <footer><span>WORLD 04 · THE STRENGTH I SEE IN YOU</span><span>MADE WITH RESPECT & ADMIRATION</span><a href="#portrait">BACK TO THE BEGINNING ↑</a></footer>
        <AnimatePresence>
          {personalNote && (
            <motion.div className="w4-ref-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPersonalNote(false)}>
              <motion.article initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }} onClick={e => e.stopPropagation()}>
                <button className="w4-ref-modal-close" onClick={() => setPersonalNote(false)} aria-label="Close"><X /></button>
                <small>JUST FOR YOU · TEJASWINNI</small>
                <h3>A little note for you.</h3>
                <p>{noteText}</p>
                <em>With genuine admiration. ♡</em>
                <button className="w4-ref-copy" onClick={copyNote}>{copied ? <><Check size={15} /> COPIED</> : "COPY THIS NOTE"}</button>
              </motion.article>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
