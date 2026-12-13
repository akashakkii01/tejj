"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Check, Heart, X } from "lucide-react";
import "./world-four-hero.css";

const keepsakes = [
  ["YOUR OWN VOICE", "Never lose the way you see the world.", "Listen, learn, and stay open to new ideas — but let your decisions still sound like you. Your perspective deserves room."],
  ["YOUR KIND HEART", "Let kindness include you, too.", "Care for people, but never forget that your peace, boundaries, and feelings deserve care as well."],
  ["YOUR SENSE OF WONDER", "Keep finding reasons to look closer.", "Let little things still make you smile. Keep noticing, asking, laughing, and discovering what makes an ordinary day feel special."],
  ["YOUR OPEN ROAD", "There are still so many places waiting.", "May there always be another view to discover, another road to wander, and another mountain morning that makes you pause."],
  ["YOUR OWN DIRECTION", "A life that feels like yours.", "There is no single timeline you have to follow. Take the turns that feel right, change direction when you need to, and make the journey your own."]
];

const noteText = "I wanted this part of the world to feel a little more like you — so I kept thinking about the places you would love to see, the mountains and open roads, the songs that deserved a place here, and of course, a little Captain America touch. None of this is meant to tell you who to be. It is just a collection of small things I remembered and wanted to bring together. I hope life gives you new places to explore, music for every kind of day, unexpected little adventures, and people who make you feel comfortable being completely yourself. Keep choosing your own path, at your own pace. And never forget to save a little kindness for yourself, too. I hope this makes you smile. ♡";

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
          <div className="w4-ref-section-label"><span>05</span> / THE MANY PARTS THAT MAKE YOU YOU</div>
          <div className="w4-ref-chapter05-heading">
            <p className="w4-ref-overline">NO ONE IS JUST ONE THING</p>
            <h2>Not a perfect picture.<br /><em>A real person.</em></h2>
            <p>There is no one-line description that could capture a person. So this part is made from little things instead — places you want to see, stories and songs you enjoy, and the things that make this world feel a bit more familiar.</p>
          </div>
          <div className="w4-ref-chapter05-scenes">
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }}>
              <span>01 / THE PLACES THAT CALL</span><h3>Somewhere<br /><em>new awaits.</em></h3>
              <p>Here is to the mountain views, winding roads, fresh air, and all those new places that make you stop for a moment and take it all in.</p><b>↗</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .12 }}>
              <span>02 / THE LITTLE DETAILS</span><h3>Things remembered<br /><em>matter, too.</em></h3>
              <p>A song mentioned in passing, a story you love, a tiny detail someone remembers. Those little things can make a place feel less like a template and more like it was made with care.</p><b>✧</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .24 }}>
              <span>03 / YOUR KIND OF HERO</span><h3>Keep your<br /><em>own kind of courage.</em></h3>
              <p>And yes, Captain America gets his own little moment here. Some favourites deserve more than just a passing mention.</p><b>✦</b>
            </motion.article>
          </div>
          <div className="w4-ref-memory-ribbon"><span>REMEMBERED WITH CARE</span><i>✦</i><span>THE MOUNTAINS YOU WANT TO SEE</span><i>✦</i><span>THE SONGS CHOSEN FOR YOU</span><i>✦</i><span>CAPTAIN AMERICA</span></div>
          <p className="w4-ref-chapter05-foot">NOT JUST A WORLD OF WORDS — A WORLD MADE OF LITTLE DETAILS.</p>
        </div>
      </section>

      <section className="w4-ref-keep w4-ref-chapter06" id="keep">
        <div className="w4-ref-chapter06-inner">
          <div className="w4-ref-chapter06-glimmer" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div className="w4-ref-section-label"><span>06</span> / THINGS WORTH KEEPING CLOSE</div>
          <p className="w4-ref-overline">A FEW THINGS I HOPE LIFE NEVER MAKES YOU FORGET</p>
          <h2>Keep what makes<br /><em>you, you.</em></h2>
          <p className="w4-ref-chapter06-intro">Not advice, not expectations — just a few gentle reminders. Tap one and keep whichever feels right today.</p>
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
          <div className="w4-ref-chapter06-postcard"><span>POSTCARD FROM THE ROAD AHEAD</span><strong>More mountains. More music. More moments that feel like yours.</strong><small>UNTIL THE NEXT BEAUTIFUL PLACE — KEEP GOING AT YOUR OWN PACE.</small></div>
        </div>
      </section>

      <section className="w4-ref-finale w4-ref-chapter07" id="finale">
        <div className="w4-ref-chapter07-glow" aria-hidden="true" />
        <div className="w4-ref-finale-stars" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ "--star": i } as React.CSSProperties} />)}</div>
        <div className="w4-ref-section-label"><span>07</span> / A LITTLE WISH FOR THE ROAD AHEAD</div>
        <div className="w4-ref-final-content">
          <span className="w4-ref-final-mark">✦</span>
          <p className="w4-ref-overline">WHEREVER LIFE TAKES YOU</p>
          <h2>May it feel<br /><em>like your own.</em></h2>
          <p>May your camera roll fill with mountain mornings, unfamiliar streets, little cafés, beautiful views, and the kind of small adventures you end up remembering for years.</p>
          <p>May there always be a new song for the journey, a place worth getting lost in, and people around whom you can laugh without thinking twice. Take your time, change your mind, choose your own direction. The best parts of your story are still yours to write.</p>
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
