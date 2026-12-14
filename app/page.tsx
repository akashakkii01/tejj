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
        <div className="w4-agreed-wrap w4-art-of-you-wrap">
          <div className="w4-agreed-kicker"><span>05</span><i /> THE ART OF BEING YOU</div>
          <motion.header className="w4-art-of-you-opening" initial={reduced ? false : {opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:1}}>
            <p>THE BEAUTY OF THE LITTLE THINGS</p>
            <h2>A thousand little things.<br/><em>One unforgettable you.</em></h2>
            <span>Not a portrait made of perfect words. Just a few moments, places and details that deserve to be remembered.</span>
            <a href="#w4-scene-one">LET THE STORY UNFOLD <b>↓</b></a>
          </motion.header>

          <motion.article className="w4-photo-scene w4-photo-travel" id="w4-scene-one" initial={reduced?false:{opacity:0}} whileInView={{opacity:1}} viewport={{once:true,amount:.2}} transition={{duration:1}}>
            <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=88" alt="A winding road through a vast open landscape"/>
            <div className="w4-photo-shade"/>
            <div className="w4-photo-copy"><small>01 / THE JOY OF DISCOVERY</small><h3>There is always<br/>a little more <em>world.</em></h3><p>New roads, unfamiliar streets, views that make you stop for a moment. May there always be somewhere new waiting beyond the horizon.</p></div>
            <span className="w4-photo-index">01 — GO WHERE THE DAY TAKES YOU</span>
          </motion.article>

          <motion.article className="w4-photo-scene w4-photo-mountains" initial={reduced?false:{opacity:0}} whileInView={{opacity:1}} viewport={{once:true,amount:.2}} transition={{duration:1}}>
            <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=88" alt="Snow-covered mountain peaks beneath an open sky"/>
            <div className="w4-photo-shade"/>
            <div className="w4-photo-copy"><small>02 / THE PLACES THAT CALL</small><h3>Somewhere between<br/>the clouds and the <em>quiet.</em></h3><p>Mountains, fresh air, winding roads and the kind of views that ask nothing from you except to be present. A little love letter to the places you are drawn to — especially Uttarakhand.</p></div>
            <span className="w4-photo-index">02 — TAKE THE SCENIC ROUTE</span>
          </motion.article>

          <motion.article className="w4-photo-scene w4-photo-music" initial={reduced?false:{opacity:0}} whileInView={{opacity:1}} viewport={{once:true,amount:.2}} transition={{duration:1}}>
            <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=2200&q=88" alt="A musician performing beneath warm stage lights"/>
            <div className="w4-photo-shade"/>
            <div className="w4-photo-copy"><small>03 / A SOUNDTRACK OF YOUR OWN</small><h3>Some feelings<br/>arrive <em>as music.</em></h3><p>For the long rides, the quiet evenings, the lyrics that somehow say it better. May you always find a song for every version of the day.</p></div>
            <span className="w4-photo-index">03 — PRESS PLAY ON LIFE</span>
          </motion.article>

          <motion.article className="w4-photo-scene w4-photo-memory" initial={reduced?false:{opacity:0}} whileInView={{opacity:1}} viewport={{once:true,amount:.2}} transition={{duration:1}}>
            <img src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=2200&q=88" alt="Railway tracks stretching into the distance"/>
            <div className="w4-photo-shade"/>
            <div className="w4-photo-copy"><small>04 / THE JOURNEY HOME</small><h3>Some memories<br/>never really <em>leave.</em></h3><p>Jaipur to your village. The upper berth you and your sister claimed. Papa arriving with chai and patties at Agra. The waits at Etawah. Amma waiting at home. A whole childhood tucked inside an ordinary train journey.</p></div>
            <span className="w4-photo-index">04 — WINDOW SEAT, ALWAYS</span>
          </motion.article>

          <motion.div className="w4-art-of-you-last" initial={reduced?false:{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.9}}>
            <span>SOME DETAILS DON'T NEED A FRAME.</span>
            <h3>They simply make<br/><em>a story feel like yours.</em></h3>
            <small>NOT THE WHOLE PICTURE. JUST A FEW THINGS WORTH REMEMBERING. ♡</small>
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
