"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Heart, X } from "lucide-react";
import "./world-four-hero.css";

const keepsakes = [
  ["YOUR MIND", "Curiosity with a point of view.", "Keep asking questions, exploring ideas, and forming opinions that are genuinely your own."],
  ["YOUR VOICE", "The courage to speak honestly.", "Your thoughts deserve to be heard. You can be considerate of others without silencing yourself."],
  ["YOUR HEART", "Kindness with boundaries.", "Care deeply, but remember that your own peace and feelings deserve the same care you give to others."],
  ["YOUR COURAGE", "The strength to begin again.", "You do not need to have every step figured out. Small steps, difficult choices, and fresh starts all count."],
  ["YOUR PATH", "A life that feels like yours.", "There is no single timeline you have to follow. Let your choices reflect your values, hopes, and the person you want to become."]
];

const noteText = "I made this because I wanted to celebrate the things I admire about you — your own perspective, your values, your kindness, and the way you keep becoming yourself. I hope life gives you beautiful places to discover, reasons to laugh, people who listen, and the freedom to choose a path that feels right to you. And on difficult days, remember that you do not have to be strong every second. You deserve the same patience you give to others. Keep being wonderfully, unapologetically you. ♡";

export default function WorldFour() {
  const [openKeep, setOpenKeep] = useState(-1);
  const [personalNote, setPersonalNote] = useState(false);
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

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
      <section className="w4-ref-portrait w4-ref-chapter05" id="portrait">
        <div className="w4-ref-chapter05-inner">
          <div className="w4-ref-section-label"><span>05</span> / THE MANY PARTS THAT MAKE YOU YOU</div>
          <div className="w4-ref-chapter05-heading">
            <p className="w4-ref-overline">NO ONE IS JUST ONE THING</p>
            <h2>Not a perfect picture.<br /><em>A real person.</em></h2>
            <p>You get to be all of it — curious, thoughtful, brave, uncertain, growing. You never have to fit inside one description.</p>
          </div>
          <div className="w4-ref-chapter05-scenes">
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }}>
              <span>01 / YOUR VOICE</span><h3>A mind<br /><em>of your own.</em></h3>
              <p>Keep asking questions. Keep forming opinions. Your perspective deserves room to grow.</p><b>✳</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .12 }}>
              <span>02 / YOUR HEART</span><h3>Softness<br /><em>is strength, too.</em></h3>
              <p>You can care deeply and still have boundaries. You can be strong and still need comfort.</p><b>✧</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .24 }}>
              <span>03 / YOUR JOURNEY</span><h3>Always<br /><em>becoming.</em></h3>
              <p>Change, learn, begin again. There is no deadline for becoming who you want to be.</p><b>↗</b>
            </motion.article>
          </div>
          <p className="w4-ref-chapter05-foot">YOUR VOICE · YOUR CHOICES · YOUR OWN PACE</p>
        </div>
      </section>

      <section className="w4-ref-keep w4-ref-chapter06" id="keep">
        <div className="w4-ref-chapter06-inner">
          <div className="w4-ref-section-label"><span>06</span> / THINGS WORTH KEEPING CLOSE</div>
          <p className="w4-ref-overline">A FEW THINGS I HOPE LIFE NEVER MAKES YOU FORGET</p>
          <h2>Keep what makes<br /><em>you, you.</em></h2>
          <p className="w4-ref-chapter06-intro">Little reminders for whenever you need them. Choose one to open.</p>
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
          <p className="w4-ref-chapter06-end">Keep your values close. Keep your wonder alive. And never make yourself smaller to fit somewhere.</p>
        </div>
      </section>

      <section className="w4-ref-finale w4-ref-chapter07" id="finale">
        <div className="w4-ref-chapter07-glow" aria-hidden="true" />
        <div className="w4-ref-section-label"><span>07</span> / A LITTLE WISH FOR THE ROAD AHEAD</div>
        <div className="w4-ref-final-content">
          <span className="w4-ref-final-mark">✦</span>
          <p className="w4-ref-overline">WHEREVER LIFE TAKES YOU</p>
          <h2>May it feel<br /><em>like your own.</em></h2>
          <p>I hope the road ahead brings places that take your breath away, people who make you feel understood, and opportunities that make you excited for what comes next.</p>
          <p>Keep your independent mind, your kind heart, and the courage to choose what feels right for you. You do not have to be perfect. Just keep being yourself.</p>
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
