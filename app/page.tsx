"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Check, Heart, X } from "lucide-react";
import "./world-four-hero.css";

const keepsakes = [
  ["SAFETY", "Freedom should feel safe.", "You should be able to travel, explore, study, work and enjoy ordinary moments without having to plan your life around harassment or intimidation. The responsibility for harmful behaviour never belongs to you."],
  ["TO BE HEARD", "Your voice deserves space.", "Your opinions, experiences and questions matter. You can speak up, disagree and be taken seriously without having to make your words smaller for someone else's comfort."],
  ["DIGNITY", "Respect is never conditional.", "Your clothes, choices, ambitions, relationships and independence do not decide whether you deserve respect. You never have to prove your worth by being quiet or agreeable."],
  ["FREEDOM", "Your life. Your direction.", "You get to choose your own path, change your mind, set boundaries, discover new places and decide what a fulfilling life looks like to you."],
  ["SOLIDARITY", "Equality means standing together.", "Listening to women, respecting their choices and making room for their voices should be part of everyday life — not something they have to keep asking for."]
];

const noteText = "I wanted these last moments of this little world to hold more than one side of you. The part that knows her own mind, makes her own choices and wants the freedom to discover life in her own way. The part that believes women deserve equality, safety, dignity and a voice that is heard. And the part that can find happiness in a journey, a mountain view, a new place or a song that arrives at just the right moment. I hope you never feel you have to become smaller to fit someone else's expectations. Keep your independence, your opinions, your curiosity and your boundaries. And remember that being strong doesn't mean you have to be strong every single day; you deserve kindness and room to rest, too. May there always be new roads to explore, beautiful places to see and music to make the journey better. This is simply a small world made with care, from details I remembered. ♡";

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
          <div className="w4-ref-section-label"><span>05</span> / WHAT YOU STAND FOR</div>
          <div className="w4-ref-chapter05-heading">
            <p className="w4-ref-overline">A FEW DETAILS I REMEMBER</p>
            <h2>A little<br /><em>like you.</em></h2>
            <p>Places you love, things you enjoy and the ideas that matter to you. A few familiar pieces, brought together in one place.</p>
            <div className="w4-journal-caption"><span>FIELD NOTES · 01</span><i>✦</i><span>THE DETAILS THAT STAY</span></div>
          </div>
          <div className="w4-ref-chapter05-scenes w4-personal-scenes">
            <motion.article className="w4-personal-travel" initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65 }}>
              <span>01 / THE OPEN ROAD</span><div className="w4-personal-art w4-art-travel" aria-hidden="true"><i>↗</i><b>GO<br/>EXPLORE</b></div>
              <h3>Travelling<br/><em>and new places.</em></h3><p>You love travelling and discovering places.</p>
            </motion.article>
            <motion.article className="w4-personal-mountains" initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65, delay: .08 }}>
              <span>02 / THE MOUNTAINS</span><div className="w4-personal-art w4-art-mountain" aria-hidden="true"><i/><b>UTTARAKHAND</b></div>
              <h3>Mountains<br/><em>and nature.</em></h3><p>Mountain views, nature and Uttarakhand.</p>
            </motion.article>
            <motion.article className="w4-personal-music" initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65, delay: .16 }}>
              <span>03 / ON REPEAT</span><div className="w4-personal-art w4-art-music" aria-hidden="true"><i>♫</i><b>♪　♫　♪</b></div>
              <h3>A love<br/><em>for music.</em></h3><p>Music has a place in the things you enjoy.</p>
            </motion.article>
            <motion.article className="w4-personal-captain" initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65, delay: .24 }}>
              <span>04 / THE HERO YOU LIKE</span><div className="w4-personal-art w4-art-shield" aria-hidden="true"><i>★</i></div>
              <h3>Captain America<br/><em>and Steve Rogers.</em></h3><p>A little nod to a hero you admire.</p>
            </motion.article>
            <motion.article className="w4-personal-values" initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65, delay: .32 }}>
              <span>05 / WHAT MATTERS</span><div className="w4-personal-art w4-art-values" aria-hidden="true"><b>VOICE<br/>· DIGNITY<br/>· FREEDOM</b><i>✳</i></div>
              <h3>Equality<br/><em>and women's rights.</em></h3><p>Women's safety, dignity, freedom, equality and being heard matter to you.</p>
            </motion.article>
          </div>
          <div className="w4-ref-memory-ribbon"><span>NEW PLACES</span><i>✦</i><span>MOUNTAINS</span><i>✦</i><span>MUSIC</span><i>✦</i><span>STEVE ROGERS</span></div>
          <p className="w4-ref-chapter05-foot">NOT A DEFINITION — JUST ROOM FOR WHAT MATTERS TO YOU.</p>
        </div>
      </section>

      <section className="w4-ref-keep w4-ref-chapter06" id="keep">
        <div className="w4-ref-chapter06-inner">
          <div className="w4-ref-chapter06-glimmer" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div className="w4-ref-section-label"><span>06</span> / THE WORLD SHOULD BE KINDER</div>
          <p className="w4-ref-overline">SAFETY IS NOT TOO MUCH TO ASK</p>
          <h2>A world<br /><em>without fear.</em></h2>
          <p className="w4-ref-chapter06-intro">A kinder world is one where you can move freely, make your own choices and be heard without fear. Safety, equality and dignity should be ordinary parts of life — never privileges you have to earn.</p>
          <div className="w4-kindness-note"><span>✳</span><p>Not a favour. Not a reward.<br/><em>Something everyone deserves.</em></p></div>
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
          <div className="w4-ref-chapter06-postcard"><span>THE WORLD WE SHOULD KEEP WORKING TOWARDS</span><strong>A world where your freedom is respected, your voice is heard and you never have to trade one for the other.</strong><small>SAFETY IS A RIGHT. DIGNITY IS A RIGHT. FREEDOM IS A RIGHT.</small><i aria-hidden="true">✿</i></div>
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
          <p>You can be independent, sure of your choices and strong in your beliefs — and still have days when you feel tired, uncertain or simply need a little quiet. Those things don&apos;t contradict each other. You never have to prove your strength every day.</p>
          <p>I hope you keep choosing your own direction: the places you want to see, the mountains that call you, the songs you return to and the things you believe in. May you always have the freedom to explore, the confidence to speak your mind and people around you who respect your boundaries. And when life gets heavy, I hope it gives you space to rest, too. A little reminder that strength can be gentle, and independence can still make room for care.</p>
          <div className="w4-finale-keepsake"><span>FOR THE NEXT LITTLE ADVENTURE</span><b>new roads · favourite songs · mountain air</b><i>♡</i></div>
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
