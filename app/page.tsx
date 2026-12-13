"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Check, Heart, X } from "lucide-react";
import "./world-four-hero.css";

const keepsakes = [
  ["YOUR VOICE", "Never make yourself smaller to be heard.", "Your thoughts deserve space. Keep asking questions, speaking honestly, and standing by what matters to you — even when it would be easier to stay quiet."],
  ["WOMEN STANDING TOGETHER", "A little support can mean a lot.", "Keep making room for women's voices, choices, safety and opportunities. Respect should never depend on how loudly someone has to ask for it."],
  ["YOUR FREEDOM", "Your life. Your choices. Your pace.", "You deserve to move through the world without having to apologise for your independence. Choose what feels right for you, set your boundaries, and change your mind whenever you need."],
  ["YOUR SOFTER DAYS", "You don't have to be strong every minute.", "Strength can look like speaking up. It can also look like resting, asking for help, saying no, or letting someone care for you. You deserve gentleness, too."],
  ["YOUR OPEN ROAD", "Keep a little wonder for yourself.", "May there always be another mountain view, another song for the journey, and another place that reminds you how wide and beautiful life can be."]
];

const noteText = "I wanted this world to hold more than pretty places and favourite songs. I wanted it to leave room for the things that matter to you — having your own voice, standing up for women, and believing that every woman deserves safety, dignity and the freedom to make her own choices. You should never have to make yourself smaller to make others comfortable. And you should never have to be strong every second, either. I hope you find people who listen, respect your boundaries, celebrate your independence and make it easy to be yourself. I also hope there are always mountains to wander towards, songs for every kind of day, and little adventures waiting around the corner. This is simply a small world made with care, from details I remembered. ♡";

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
        <div className="w4-ref-chapter05-inner">
          <div className="w4-ref-section-label"><span>05</span> / STRENGTH, VOICE & THE RIGHT TO BE YOURSELF</div>
          <div className="w4-ref-chapter05-heading">
            <p className="w4-ref-overline">A QUIET KIND OF COURAGE. A VOICE THAT MATTERS.</p>
            <h2>Strong in her own way.<br /><em>Free to be herself.</em></h2>
            <p>Strength is not about being fearless every day. Sometimes it is speaking up, standing beside other women, setting a boundary, or simply refusing to let the world decide how small you should be.</p>
          </div>
          <div className="w4-ref-chapter05-scenes">
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }}>
              <span>01 / A VOICE THAT DESERVES SPACE</span><h3>Never make<br /><em>yourself smaller.</em></h3>
              <p>Keep speaking with honesty. Your opinions, boundaries and ambitions deserve to be taken seriously — without you having to apologise for having them.</p><b>↗</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .12 }}>
              <span>02 / WOMEN STANDING TOGETHER</span><h3>Support should<br /><em>show up.</em></h3>
              <p>Women deserve to be heard, believed, respected and safe. Standing up for one another is not a small thing; it helps make room for a fairer, kinder world.</p><b>✧</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .24 }}>
              <span>03 / FREEDOM WITHOUT APOLOGY</span><h3>Your life.<br /><em>Your direction.</em></h3>
              <p>You deserve to make choices, travel, dream, say no, change your mind and take up space. Respect should not come with conditions.</p><b>✦</b>
            </motion.article>
          </div>
          <div className="w4-ref-memory-ribbon"><span>HER VOICE MATTERS</span><i>✦</i><span>WOMEN DESERVE SAFETY</span><i>✦</i><span>FREEDOM & DIGNITY</span><i>✦</i><span>STRENGTH WITH SOFTNESS</span></div>
          <p className="w4-ref-chapter05-foot">NOT A DEFINITION OF HER — A LITTLE SPACE THAT RESPECTS WHO SHE IS.</p>
        </div>
      </section>

      <section className="w4-ref-keep w4-ref-chapter06" id="keep">
        <div className="w4-ref-chapter06-inner">
          <div className="w4-ref-chapter06-glimmer" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div className="w4-ref-section-label"><span>06</span> / THINGS WORTH KEEPING CLOSE</div>
          <p className="w4-ref-overline">FOR THE DAYS YOU NEED A REMINDER</p>
          <h2>Never lose<br /><em>yourself.</em></h2>
          <p className="w4-ref-chapter06-intro">Your independence and your softness can exist together. Open a note — not because you need advice, but because everyone deserves to hear these things sometimes.</p>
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
          <div className="w4-ref-chapter06-postcard"><span>A NOTE TO CARRY WITH YOU</span><strong>You deserve respect on your loud days, your quiet days, and every day in between.</strong><small>KEEP YOUR VOICE. KEEP YOUR BOUNDARIES. KEEP YOURSELF.</small></div>
        </div>
      </section>

      <section className="w4-ref-finale w4-ref-chapter07" id="finale">
        <div className="w4-ref-chapter07-glow" aria-hidden="true" />
        <div className="w4-ref-finale-stars" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ "--star": i } as React.CSSProperties} />)}</div>
        <div className="w4-ref-section-label"><span>07</span> / A WORLD THAT MAKES ROOM FOR YOU</div>
        <div className="w4-ref-final-content">
          <span className="w4-ref-final-mark">✦</span>
          <p className="w4-ref-overline">YOU DESERVE TO FEEL SAFE, HEARD & FREE</p>
          <h2>Never dim<br /><em>your own light.</em></h2>
          <p>May you live in a world where women can walk without fear, speak without being dismissed, dream without being limited, and make choices without having to defend their right to make them.</p>
          <p>May you always have people who stand beside you, respect your boundaries and celebrate the person you are. And when you are tired of being strong, may you find the comfort to rest. Your voice matters. Your freedom matters. You matter — exactly as you are. May there still be mountains to explore, music for the journey, and a little Captain America courage along the way.</p>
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
