"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Heart, X } from "lucide-react";
import "./world-four-hero.css";

const keepsakes = [
  ["YOUR OWN VOICE", "Never lose the way you see the world.", "Listen, learn, and stay open to new ideas — but let your decisions still sound like you. Your perspective deserves room."],
  ["YOUR KIND HEART", "Let kindness include you, too.", "Care for people, but never forget that your peace, boundaries, and feelings deserve care as well."],
  ["YOUR SENSE OF WONDER", "Keep finding reasons to look closer.", "Let little things still make you smile. Keep noticing, asking, laughing, and discovering what makes an ordinary day feel special."],
  ["YOUR OPEN ROAD", "There are still so many places waiting.", "May there always be another view to discover, another road to wander, and another mountain morning that makes you pause."],
  ["YOUR OWN DIRECTION", "A life that feels like yours.", "There is no single timeline you have to follow. Take the turns that feel right, change direction when you need to, and make the journey your own."]
];

const noteText = "I made this little world by remembering the details you have shared — the places you would love to explore, the music I wanted to choose thoughtfully for you, and even a little corner for Captain America. I hope the world keeps surprising you with beautiful journeys, mountain views, songs that find the right moment, and people who make you feel understood. Keep your own voice, your kindness, and the freedom to choose a life that feels like yours. And on the days when everything feels heavy, please remember you do not have to be strong every second. You deserve gentleness, too. This is simply a little reminder that the details you share can matter. ♡";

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
            <p>You are more than a list of qualities. You are also the little details you share, the places that call to you, the stories you love, and all the versions of yourself still waiting to unfold.</p>
          </div>
          <div className="w4-ref-chapter05-scenes">
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }}>
              <span>01 / THE PLACES THAT CALL</span><h3>Somewhere<br /><em>new awaits.</em></h3>
              <p>May the roads you take lead to mountain air, beautiful views, and places that make you want to stay a little longer.</p><b>↗</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .12 }}>
              <span>02 / THE LITTLE DETAILS</span><h3>Things remembered<br /><em>matter, too.</em></h3>
              <p>A song, a passing mention, a favourite story. Sometimes the smallest details are the ones worth keeping.</p><b>✧</b>
            </motion.article>
            <motion.article initial={reduced ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .24 }}>
              <span>03 / YOUR KIND OF HERO</span><h3>Keep your<br /><em>own kind of courage.</em></h3>
              <p>A little Captain America corner made it in here, because I remembered he is one of your favourites.</p><b>✦</b>
            </motion.article>
          </div>
          <div className="w4-ref-memory-ribbon"><span>REMEMBERED WITH CARE</span><i>✦</i><span>THE MOUNTAINS YOU WANT TO SEE</span><i>✦</i><span>THE SONGS CHOSEN FOR YOU</span><i>✦</i><span>CAPTAIN AMERICA</span></div>
          <p className="w4-ref-chapter05-foot">NOT JUST A WORLD OF WORDS — A WORLD MADE OF LITTLE DETAILS.</p>
        </div>
      </section>

      <section className="w4-ref-keep w4-ref-chapter06" id="keep">
        <div className="w4-ref-chapter06-inner">
          <div className="w4-ref-section-label"><span>06</span> / THINGS WORTH KEEPING CLOSE</div>
          <p className="w4-ref-overline">A FEW THINGS I HOPE LIFE NEVER MAKES YOU FORGET</p>
          <h2>Keep what makes<br /><em>you, you.</em></h2>
          <p className="w4-ref-chapter06-intro">A few things I hope you carry with you — wherever the next road takes you. Open the one you need today.</p>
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
        <div className="w4-ref-section-label"><span>07</span> / A LITTLE WISH FOR THE ROAD AHEAD</div>
        <div className="w4-ref-final-content">
          <span className="w4-ref-final-mark">✦</span>
          <p className="w4-ref-overline">WHEREVER LIFE TAKES YOU</p>
          <h2>May it feel<br /><em>like your own.</em></h2>
          <p>May there be mountain mornings, unfamiliar streets, songs that arrive at exactly the right moment, and little adventures that become favourite memories.</p>
          <p>May you always have the freedom to change, the courage to choose your own direction, and people beside you who make the journey feel lighter. You do not have to become anyone else. There is already so much ahead for you to discover as yourself.</p>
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
