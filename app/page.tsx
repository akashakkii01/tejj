"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import "./world-four-hero.css";

const noteText = "I hope life gives you beautiful places to discover, music for the long journeys, and people who make you feel heard and understood. Keep choosing your own path. Keep the values that matter to you. And on the days when you feel tired, remember that you do not have to be strong every second. You deserve patience, gentleness and room to rest, too. ♡";

export default function TejjChapters() {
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
    <main className="w4-agreed-only">
      <section className="w4-agreed-05 w4-art-of-you" id="portrait">
        <div className="w4-art-of-you-grain" aria-hidden="true" />
        <div className="w4-art-of-you-wrap">
          <div className="w4-agreed-kicker"><span>05</span><i /> THE ART OF BEING YOU</div>
          <motion.header className="w4-art-of-you-opening" initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <p className="w4-art-of-you-overline">NOT A BIOGRAPHY. JUST A FEW DETAILS THAT STAY.</p>
            <h2>There is a whole<br />world in <em>the little things.</em></h2>
            <p className="w4-art-of-you-intro">Some things do not need a grand introduction. A favourite kind of place. A song that finds its way into a day. A memory that still feels like home.</p>
            <a href="#w4-scene-one" className="w4-art-of-you-discover">STEP INTO THE STORY <span>↓</span></a>
          </motion.header>

          <div className="w4-art-of-you-film" id="w4-scene-one">
            <motion.div className="w4-art-scene w4-scene-travel" initial={reduced ? false : { opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .9 }}>
              <div className="w4-scene-landscape" aria-hidden="true"><i className="w4-scene-sun" /><i className="w4-scene-ridge ridge-back" /><i className="w4-scene-ridge ridge-front" /><i className="w4-scene-road" /></div>
              <div className="w4-scene-copy"><small>01 — THE CALL OF SOMEWHERE</small><h3>Somewhere<br />you have <em>never been.</em></h3><p>The joy of discovering a new place. The pause when a view takes your words away. The feeling that there is still so much of the world waiting to be seen.</p></div>
              <span className="w4-scene-side-note">GO A LITTLE FURTHER ↗</span>
            </motion.div>

            <motion.div className="w4-art-scene w4-scene-mountain" initial={reduced ? false : { opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .9 }}>
              <div className="w4-mountain-panorama" aria-hidden="true"><i /><b /><span /></div>
              <div className="w4-scene-copy"><small>02 — A PLACE TO BREATHE</small><h3>Closer to the<br /><em>mountains. Closer to wonder.</em></h3><p>Open skies, winding roads, quiet valleys and that unmistakable feeling of being somewhere beautiful. A little nod to the mountains and Uttarakhand.</p></div>
              <span className="w4-scene-side-note">LET THE VIEW SPEAK</span>
            </motion.div>

            <motion.div className="w4-art-scene w4-scene-music" initial={reduced ? false : { opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .9 }}>
              <div className="w4-music-orbit" aria-hidden="true"><i /><b>♫</b><span> SIDE A · SIDE B · REPEAT </span></div>
              <div className="w4-scene-copy"><small>03 — THE SOUNDTRACK</small><h3>Some days<br />are better <em>with a song.</em></h3><p>For long journeys, slow evenings, unexpected smiles and all the moments that deserve their own soundtrack. Press play on whatever feels like you.</p></div>
            </motion.div>

            <motion.div className="w4-art-scene w4-scene-memory" initial={reduced ? false : { opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .9 }}>
              <div className="w4-memory-window" aria-hidden="true"><div className="w4-memory-sky" /><div className="w4-memory-fields" /><div className="w4-memory-frame"><i /><b /><span /></div><small>WINDOW SEAT · SOMEWHERE BETWEEN STATIONS</small></div>
              <div className="w4-scene-copy"><small>04 — THE JOURNEY HOME</small><h3>Some memories<br />never really <em>leave.</em></h3><p>Jaipur to your village. The upper berth you and your sister claimed. Papa arriving with chai and patties at Agra. The waits at Etawah. Amma waiting at home. A journey made of details that still feel close.</p></div>
            </motion.div>
          </div>

          <motion.div className="w4-art-of-you-last" initial={reduced ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .9 }}>
            <span>AND THAT IS THE THING ABOUT LITTLE DETAILS…</span>
            <p>They do not tell the whole story.</p>
            <h3>They just make<br /><em>the story feel yours.</em></h3>
            <small>NOT A DEFINITION. NOT THE WHOLE PICTURE. JUST THINGS WORTH REMEMBERING. ♡</small>
          </motion.div>
        </div>
      </section>

      <section className="w4-agreed-06" id="keep">
        <div className="w4-agreed-wrap">
          <div className="w4-agreed-kicker"><span>06</span><i /> WHAT YOU STAND FOR</div>
          <div className="w4-agreed-06-head">
            <p>SOME THINGS ARE WORTH STANDING UP FOR</p>
            <h2>Your voice.<br /><em>Your choices.</em><br />Your dignity.</h2>
            <span>A few values you have spoken about — not a speech on your behalf, just a reminder that they matter.</span>
          </div>
          <div className="w4-value-list">
            <motion.div initial={reduced ? false : { opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><span>01</span><section><small>SAFETY</small><h3>Freedom should feel safe.</h3><p>You deserve to move through the world without fear being treated as the price of being independent.</p></section><b>✳</b></motion.div>
            <motion.div initial={reduced ? false : { opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: .08 }}><span>02</span><section><small>DIGNITY</small><h3>Respect is not conditional.</h3><p>Your worth is never decided by your clothes, choices, opinions or how comfortable they make someone else.</p></section><b>✧</b></motion.div>
            <motion.div initial={reduced ? false : { opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: .16 }}><span>03</span><section><small>EQUALITY</small><h3>Every voice deserves room.</h3><p>Women should be heard, taken seriously and treated as equals — without having to keep asking for it.</p></section><b>✳</b></motion.div>
            <motion.div initial={reduced ? false : { opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: .24 }}><span>04</span><section><small>FREEDOM</small><h3>Your life. Your direction.</h3><p>You get to make your own decisions, change your mind, set boundaries and choose the path that feels right.</p></section><b>✧</b></motion.div>
          </div>
          <div className="w4-value-last">NO ONE SHOULD HAVE TO BECOME SMALLER TO BE RESPECTED.</div>
        </div>
      </section>

      <section className="w4-agreed-07" id="finale">
        <div className="w4-agreed-night-glow" /><div className="w4-agreed-stars" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ "--twinkle": i } as React.CSSProperties} />)}</div>
        <div className="w4-agreed-wrap">
          <div className="w4-agreed-kicker"><span>07</span><i /> EVEN THE STRONG DESERVE SOFT DAYS</div>
          <motion.div className="w4-soft-letter" initial={reduced ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8 }}>
            <p className="w4-soft-eyebrow">A QUIET LITTLE REMINDER</p>
            <h2>You don&apos;t have<br />to be <em>strong every day.</em></h2>
            <p>There can be days when you feel tired, when things do not go as planned, or when you simply do not feel like explaining how you feel. You do not have to turn every difficult moment into a lesson or pretend that everything is fine.</p>
            <p>I hope life gives you people who listen without rushing to fix everything, patience when you need it, and the freedom to take a step back whenever you need some quiet. You deserve kindness on the days when you feel unstoppable, and just as much on the days when you do not.</p>
            <p>Keep your voice, your independence, your curiosity and the things that make you who you are. But leave room for softness, too. Rest is not giving up. Asking for understanding is not weakness. And you never have to earn the right to be cared for.</p>
            <div className="w4-soft-signoff"><span>FOR ALL THE VERSIONS OF YOU</span><b>With warmth, always. <i>♡</i></b></div>
            <button onClick={() => { setCopied(false); setPersonalNote(true); }}>OPEN THE LITTLE LETTER <span>↗</span></button>
          </motion.div>
          <footer className="w4-agreed-footer"><span>05 — 06 — 07 · MADE WITH CARE</span><a href="#portrait">BACK TO 05 ↑</a></footer>
        </div>
        <AnimatePresence>{personalNote && <motion.div className="w4-ref-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPersonalNote(false)}><motion.article initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }} onClick={e => e.stopPropagation()}><button className="w4-ref-modal-close" onClick={() => setPersonalNote(false)} aria-label="Close"><X /></button><small>JUST FOR YOU · TEJASWINNI</small><h3>A little note for you.</h3><p>{noteText}</p><em>For every version of you. ♡</em><button className="w4-ref-copy" onClick={copyNote}>{copied ? <><Check size={15} /> COPIED</> : "COPY THIS NOTE"}</button></motion.article></motion.div>}</AnimatePresence>
      </section>
    </main>
  );
}
