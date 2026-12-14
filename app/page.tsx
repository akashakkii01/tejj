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
      <section className="w4-agreed-05" id="portrait">
        <div className="w4-agreed-wrap">
          <div className="w4-agreed-kicker"><span>05</span><i /> THE DETAILS I REMEMBER</div>
          <div className="w4-agreed-05-head">
            <p>A FEW LITTLE THINGS THAT STAYED WITH ME</p>
            <h2>A little world<br /><em>made of your details.</em></h2>
            <span>Not a complete picture of you. Just a handful of things you have shared, and that felt worth remembering.</span>
          </div>
          <div className="w4-agreed-detail-grid">
            <motion.article className="w4-agreed-detail w4-detail-travel" initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65 }}>
              <small>01 / THE LOVE OF EXPLORING</small><div className="w4-detail-art"><span>↗</span><b>GO<br />WHERE<br />LIFE LEADS</b></div>
              <h3>New places.<br /><em>New little stories.</em></h3><p>You love travelling, discovering places and collecting moments along the way.</p>
            </motion.article>
            <motion.article className="w4-agreed-detail w4-detail-mountains" initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65, delay: .08 }}>
              <small>02 / THE MOUNTAINS</small><div className="w4-detail-art"><span className="w4-mountain-sun" /><span className="w4-mountain-peak one" /><span className="w4-mountain-peak two" /><b>UTTARAKHAND</b></div>
              <h3>Mountain air<br /><em>and open skies.</em></h3><p>The quiet beauty of nature, the mountains and the places that make you want to pause and look around.</p>
            </motion.article>
            <motion.article className="w4-agreed-detail w4-detail-music" initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65, delay: .16 }}>
              <small>03 / ALWAYS A SONG</small><div className="w4-detail-art"><div className="w4-vinyl"><i>♫</i></div><b>PLAY<br />YOUR<br />FAVOURITE</b></div>
              <h3>Some feelings<br /><em>sound like music.</em></h3><p>A song for the journey, a melody to return to, and music that makes an ordinary moment feel different.</p>
            </motion.article>
            <motion.article className="w4-agreed-detail w4-detail-hero" initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65, delay: .24 }}>
              <small>04 / A FAMILIAR HERO</small><div className="w4-detail-art"><div className="w4-shield"><i>★</i></div><b>CAPTAIN<br />AMERICA</b></div>
              <h3>Steve Rogers<br /><em>gets a place here.</em></h3><p>A little nod to Captain America — because I remembered he is one of your favourites.</p>
            </motion.article>
          </div>
          <motion.div className="w4-agreed-memory" initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }}>
            <div><small>05 / A MEMORY FROM THE JOURNEY</small><h3>Some journeys<br /><em>stay with you.</em></h3></div>
            <p>Those summer and winter train trips from Jaipur to your village in Uttar Pradesh. You and your sister claiming the upper berth. Papa bringing chai and patties at Agra. The long waits at Etawah. And Amma waiting at home.</p>
            <span>THE LITTLE DETAILS THAT MAKE A MEMORY FEEL LIKE HOME ♡</span>
          </motion.div>
          <p className="w4-agreed-foot">NOT A DEFINITION OF YOU. JUST DETAILS I DIDN&apos;T WANT TO FORGET.</p>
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
