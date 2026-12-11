/* eslint-disable react/no-unescaped-entities */
"use client";

import { useEffect, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Compass, Copy, FileText, Heart, LockKeyhole, Printer, Share2, Volume2, VolumeX, X } from "lucide-react";

const values = [
  { id: "quiet-courage", name: "Quiet Courage", code: "01", symbol: "✦", line: "You don't have to be loud to be brave.", detail: "Steve Rogers never needed to be the loudest person in the room to stand for what mattered. There is a quieter courage in showing up, facing difficult days, and continuing in your own way. It deserves to be recognised too." },
  { id: "maturity", name: "Maturity", code: "02", symbol: "◇", line: "Understanding is a strength of its own.", detail: "Maturity is not having every answer. It is the ability to pause, see beyond the first reaction, understand different perspectives and choose your response with care. That kind of strength rarely asks for attention." },
  { id: "softness", name: "Softness", code: "03", symbol: "♡", line: "A gentle heart can still be powerful.", detail: "Kindness, warmth and a feminine spirit are not opposites of strength. You can be supportive and still have your own voice. You can be tender and still have boundaries. A soft heart is not a weak one." },
  { id: "resilience", name: "Resilience", code: "04", symbol: "✧", line: "Resting doesn't mean giving up.", detail: "Even the strongest people have moments when they need to slow down. Resilience is not pretending nothing affects you; it is giving yourself room to feel, recover, learn and continue when you are ready." },
  { id: "self-worth", name: "Self-Worth", code: "05", symbol: "★", line: "You never need to prove that you matter.", detail: "A hero's worth is not measured by how much they can carry for everyone else. You deserve respect, kindness and space to be yourself. Your value doesn't depend on being endlessly strong for other people." }
];

const reminders = [
 { id: "doubt", label: "ON THE DAYS YOU DOUBT", title: "Remember what is already in you.", body: "You do not need to have everything figured out to be moving forward. Give yourself the same patience you would offer someone you care about. One uncertain day does not define your story.", mark: "01" },
 { id: "rest", label: "ON THE DAYS YOU FEEL TIRED", title: "You are allowed to put the shield down.", body: "Being dependable does not mean carrying everything alone. Rest is not a failure of courage. You are allowed to pause, breathe, and return to the things that matter when you feel ready.", mark: "02" },
 { id: "choice", label: "WHEN THE WORLD GETS LOUD", title: "Keep your own compass.", body: "Listen, learn, and stay open to the world — but do not lose your own voice in the process. Your opinions, boundaries, hopes and choices deserve room. Your life gets to sound like you.", mark: "03" }
];

const files = [
  { code: "A-01", title: "The First Avenger", type: "CHARACTER DOSSIER", copy: "Steve Rogers was never extraordinary because of the serum. His defining quality was the person he chose to be before anyone handed him a shield.", tag: "THE MAN BEHIND THE SHIELD" },
  { code: "A-02", title: "The Vibranium Promise", type: "ARTIFACT RECORD", copy: "A shield is a symbol of protection, but its meaning comes from the person carrying it. The strongest symbol is only as good as the values behind it.", tag: "LEGACY / SYMBOLISM" },
  { code: "A-03", title: "The Compass Within", type: "FIELD NOTE", copy: "The world may change its rules. Your values can still be your north. Keep the qualities that make you you.", tag: "PERSONAL REMINDER" }
];

export default function WorldFour() {
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeValue, setActiveValue] = useState(0);
  const [shieldAwake, setShieldAwake] = useState(false);
  const [activationCount, setActivationCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeReminder, setActiveReminder] = useState(0);
  const [reminderCopyStatus, setReminderCopyStatus] = useState<"idle" | "copied" | "shared" | "error">("idle");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  useMotionValueEvent(scrollYProgress, "change", latest => {
    const nextProgress = Math.min(100, Math.max(0, Math.round(latest * 100)));
    setReadingProgress(current => current === nextProgress ? current : nextProgress);
  });

  const handleTabKey = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number, count: number, update: (next: number) => void) => {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % count;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    update(next);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  const playActivationSound = () => {
    if (!soundEnabled || typeof window === "undefined") return;
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    void ctx.resume().catch(() => undefined);
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.18, now + 0.08);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    master.connect(ctx.destination);
    const low = ctx.createOscillator();
    const lowGain = ctx.createGain();
    low.type = "sawtooth";
    low.frequency.setValueAtTime(92, now);
    low.frequency.exponentialRampToValueAtTime(38, now + 1.8);
    lowGain.gain.setValueAtTime(.55, now);
    lowGain.gain.exponentialRampToValueAtTime(.001, now + 2.1);
    low.connect(lowGain); lowGain.connect(master); low.start(now); low.stop(now + 2.15);
    const ring = ctx.createOscillator();
    const ringGain = ctx.createGain();
    ring.type = "sine";
    ring.frequency.setValueAtTime(660, now + .12);
    ring.frequency.exponentialRampToValueAtTime(220, now + 1.15);
    ringGain.gain.setValueAtTime(.001, now);
    ringGain.gain.linearRampToValueAtTime(.22, now + .14);
    ringGain.gain.exponentialRampToValueAtTime(.001, now + 1.25);
    ring.connect(ringGain); ringGain.connect(master); ring.start(now); ring.stop(now + 1.3);
    ring.onended = () => { void ctx.close().catch(() => undefined); };
  };

  const copyReminder = async () => {
    const reminder = reminders[activeReminder];
    const text = `${reminder.title}\n\n${reminder.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setReminderCopyStatus("copied");
    } catch {
      setReminderCopyStatus("error");
    }
  };

  const shareReminder = async () => {
    const reminder = reminders[activeReminder];
    const shareText = `${reminder.title}\n\n${reminder.body}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "A note from the Captain's Field Guide", text: shareText });
        setReminderCopyStatus("shared");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copyReminder();
  };

  const finalNoteText = "A different kind of strength.\n\nA little reminder for you: you can be strong on the days you feel confident, and you can be gentle with yourself on the days you don't. You deserve patience, care and understanding, too. Keep being yourself, Tejaswinni. That's more than enough.";

  const copyFinalNote = async () => {
    try {
      await navigator.clipboard.writeText(finalNoteText);
      setFinalNoteStatus("copied");
    } catch {
      setFinalNoteStatus("error");
    }
  };

  const shareFinalNote = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "A note for Tejaswinni", text: finalNoteText });
        setFinalNoteStatus("shared");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copyFinalNote();
  };

  const activateShield = () => {
    setShieldAwake(true);
    setActivationCount(v => v + 1);
    playActivationSound();
  };
  const [activeFile, setActiveFile] = useState<number | null>(null);
  const [finalNote, setFinalNote] = useState(false);
  const [finalNoteStatus, setFinalNoteStatus] = useState<"idle" | "copied" | "shared" | "error">("idle");
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActiveFile(null); setFinalNote(false); setMenuOpen(false); }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    if (activeFile === null && !finalNote) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
    if (!dialog) return;
    const focusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    ));
    const first = focusable()[0];
    first?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) { event.preventDefault(); return; }
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        firstItem.focus();
        return;
      }
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    document.addEventListener("keydown", keepFocusInside);
    return () => {
      document.removeEventListener("keydown", keepFocusInside);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [activeFile, finalNote]);

  return (
    <main className={shieldAwake ? "w4 shield-active" : "w4"} id="top">
      <a className="w4-skip-link" href="#main-content">Skip to main content</a>
      <div className="w4-mjolnir-atmosphere" aria-hidden="true"><span className="w4-storm-flare"/><span className="w4-hammer-head"/><span className="w4-hammer-handle"/><i className="bolt bolt-one"/><i className="bolt bolt-two"/><i className="bolt bolt-three"/></div>
      <div className="w4-world-backdrop" aria-hidden="true"><Image className="w4-bg-captain" src="https://townsquare.media/site/442/files/2020/07/Avengers-Endgame.jpg?format=natural&q=90&w=1800" alt="" fill priority unoptimized sizes="100vw" /><div className="w4-bg-vignette" /></div>
      <div className="w4-grain" aria-hidden="true" />
      <div className="w4-ambient" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <span key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>
      <div className="w4-progress" role="progressbar" aria-label="Page reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={readingProgress} aria-valuetext={`${readingProgress}% of the page read`}><motion.span style={{ scaleX: smoothProgress }} /></div>
      <header className="w4-nav">
        <a className="w4-brand" href="#top" aria-label="World 04 home"><span className="w4-brand-star">★</span><span>WORLD <b>04</b><small>THE STRENGTH WITHIN</small></span></a>
        <nav id="w4-main-navigation" className={menuOpen ? "w4-links open" : "w4-links"} aria-label="Main navigation">
          <a href="#legacy" onClick={() => setMenuOpen(false)}>STEVE'S INSPIRATION</a>
          <a href="#values" onClick={() => setMenuOpen(false)}>HER STRENGTH</a>
          <a href="#archive" onClick={() => setMenuOpen(false)}>THE FIELD NOTES</a><a href="#field-guide" onClick={() => setMenuOpen(false)}>HER FIELD GUIDE</a>
        </nav>
        <button className="w4-menu" type="button" onClick={() => setMenuOpen(v => !v)} aria-controls="w4-main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>{menuOpen ? <X size={18}/> : <Compass size={18}/>}</button>
      </header>

      <section className="w4-hero" id="main-content" tabIndex={-1}>
        <div className="w4-hero-grid" aria-hidden="true" />
        <div className="w4-hero-copy">
          <motion.div className="w4-classified" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <span className="w4-live-dot" /> A MESSAGE FOR TEJASWINNI <i /> EARTH-616
          </motion.div>
          <motion.p className="w4-eyebrow" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }}>A TRIBUTE TO THE STRENGTH SHE ALREADY HAS</motion.p>
          <motion.h1 initial={reduced ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .2 }}>THE STRENGTH<br/>I SEE IN <em>YOU.</em></motion.h1>
          <motion.p className="w4-hero-lead" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}>Steve Rogers is your favourite for a reason. There is more to him than the shield — the person behind it matters most. And that is what this little world is about, Tejaswinni: the strength I see in you. The way you can be gentle and supportive, while still having a mind and a strength of your own. I hope you notice those things about yourself, too.</motion.p>
          <motion.a className="w4-primary" href="#legacy" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>ENTER THE UNIVERSE <span><ArrowDown size={16}/></span></motion.a>
          <div className="w4-hero-meta"><span>FILE NO. 04-616-TW</span><span>CREATED ESPECIALLY FOR TEJASWINNI</span></div>
        </div>
        <motion.div className="w4-shield-stage" initial={reduced ? false : { opacity: 0, scale: .76, rotate: -18 }} animate={{ opacity: 1, scale: 1, rotate: [0, 1.4, 0], y: [0, -13, 0] }} transition={{ opacity: { duration: 1.1, delay: .15 }, scale: { duration: 1.1, delay: .15, ease: [.16, 1, .3, 1] }, rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" }, y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" } }}>
          <div className="w4-shield-aura" /><div className="w4-shield-orbit orbit-a" /><div className="w4-shield-orbit orbit-b" />
          <button key={activationCount} type="button" className={shieldAwake ? "w4-shield awake" : "w4-shield"} onClick={activateShield} aria-pressed={shieldAwake} aria-label="Activate Captain's shield">
            <span className="w4-shield-ring ring-one"/><span className="w4-shield-ring ring-two"/><span className="w4-shield-ring ring-three"/><span className="w4-shield-star">★</span>
          </button>
          <div className="w4-shield-caption"><span aria-live="polite" aria-atomic="true">{shieldAwake ? `SIGNAL ACTIVATED · ${String(activationCount).padStart(2, "0")}` : "VIBRANIUM ARTIFACT"}</span><i /> <span>{shieldAwake ? "TAP TO REPLAY SEQUENCE" : "CLICK TO ACTIVATE"}</span></div>
          <button className="w4-sound-toggle" type="button" onClick={() => setSoundEnabled(v => !v)} aria-label={soundEnabled ? "Mute activation sound" : "Enable activation sound"}>{soundEnabled ? <Volume2 size={13}/> : <VolumeX size={13}/>} <span>SOUND {soundEnabled ? "ON" : "OFF"}</span></button>
          <AnimatePresence>{shieldAwake && <motion.div className="w4-shield-signal" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>THE SYMBOL IS ONLY AS STRONG AS THE HEART BEHIND IT.</motion.div>}</AnimatePresence>
        </motion.div>
        <div className="w4-side-index">MARVEL-INSPIRED TRIBUTE <b>✦</b> 2026</div>
      </section>

      <section className="w4-manifesto" id="legacy">
        <div className="w4-section-stamp"><span>01</span><i/> STEVE'S INSPIRATION</div>
        <div className="w4-manifesto-body">
          <p className="w4-redline">STEVE ROGERS · THE FIRST AVENGER</p>
          <h2>It is about<br/>the person <em>behind it.</em></h2>
          <p className="w4-manifesto-copy">Before the serum, Steve Rogers was already someone worth believing in. His strength was in his character — in the way he stood by what mattered and never treated kindness as weakness. That's what makes him more than a superhero. And it's a reminder that strength can look different in every person.</p>
          <div className="w4-steve-voice"><span>STEVE ROGERS · PERSONAL LOG</span><p>“The strength that matters most isn't always the kind people can see.”</p><small>A LINE WRITTEN FOR THIS WORLD · NOT A FILM QUOTE</small></div>
          <div className="w4-quote"><span>“</span><p>Strength isn't only what you can withstand. It's also the care, courage and character you choose to carry.</p><small>A THOUGHT INSPIRED BY THE STRENGTH WITHIN</small></div>
        </div>
        <div className="w4-manifesto-art w4-steve-art">
          <Image className="w4-steve-image" src="https://cdn.marvel.com/content/1x/003cap_ons_mas_mob_02.jpg" alt="Steve Rogers as Captain America in his blue suit" fill unoptimized sizes="(max-width: 700px) 100vw, 40vw" />
          <div className="w4-steve-overlay"><span>AVENGER DOSSIER · 001</span><b>STEVE<br/>ROGERS.</b><i>THE FIRST AVENGER · EARTH-616</i></div>
          <div className="w4-steve-scan" aria-hidden="true"/>
        </div>
      </section>

      <section className="w4-values" id="values">
        <div className="w4-section-head"><div className="w4-section-stamp"><span>02</span><i/> THE CODE</div><p className="w4-redline">FIVE VALUES. ONE UNMISTAKABLE SPIRIT.</p><h2>A few things<br/>I hope you <em>see in yourself.</em></h2><p>I made these little notes around a few qualities I admire. Open each one slowly — they're not superhero powers, just things worth recognising in yourself.</p></div>
        <div className="w4-values-layout">
          <div className="w4-value-tabs" role="tablist" aria-label="Captain's values" aria-orientation="vertical">{values.map((v, i) => <button key={v.id} id={`w4-value-tab-${v.id}`} role="tab" aria-controls="w4-value-panel" tabIndex={activeValue === i ? 0 : -1} aria-selected={activeValue === i} className={activeValue === i ? "selected" : ""} onKeyDown={event => handleTabKey(event, i, values.length, setActiveValue)} onClick={() => setActiveValue(i)}><small>{v.code}</small><span>{v.symbol}</span><b>{v.name}</b><ArrowRight size={15}/></button>)}</div>
          <AnimatePresence mode="wait"><motion.article id="w4-value-panel" aria-labelledby={`w4-value-tab-${values[activeValue].id}`} tabIndex={0} className="w4-value-detail" key={activeValue} role="tabpanel" initial={reduced ? false : { opacity: 0, y: 14, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .35 }}><span className="w4-detail-number">0{activeValue + 1} / 05</span><div className="w4-detail-symbol">{values[activeValue].symbol}</div><div className="w4-value-meter" aria-label={`Value ${activeValue + 1} of 5`}><span style={{ width: `${(activeValue + 1) * 20}%` }} /></div><p className="w4-redline">A VALUE WORTH KEEPING</p><h3>{values[activeValue].name}</h3><h4>{values[activeValue].line}</h4><p>{values[activeValue].detail}</p><div className="w4-detail-foot"><span>THE CAPTAIN'S CODE</span><span>✦ ✦ ✦</span></div></motion.article></AnimatePresence>
        </div>
      </section>

      <section className="w4-archive" id="archive">
        <div className="w4-archive-head"><div><div className="w4-section-stamp"><span>03</span><i/> CLASSIFIED ARCHIVE</div><h2>Some things<br/>are worth <em>remembering.</em></h2></div><p>Three files from the Captain's world. Open each one to uncover a thought behind the symbol.</p></div>
        <div className="w4-file-grid">{files.map((file, i) => <button type="button" className="w4-file" key={file.code} onClick={() => setActiveFile(i)} aria-haspopup="dialog"><div className="w4-file-top"><span><FileText size={15}/> {file.code}</span><LockKeyhole size={15}/></div><div className="w4-file-emblem">{i === 0 ? "★" : i === 1 ? "◉" : "✦"}</div><small>{file.type}</small><b>{file.title}</b><span className="w4-file-open">OPEN FILE <ArrowUpRight size={14}/></span></button>)}</div>
        <AnimatePresence>{activeFile !== null && <motion.div className="w4-file-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveFile(null)}><motion.article role="dialog" aria-modal="true" aria-labelledby="w4-file-dialog-title" aria-describedby="w4-file-dialog-description" className="w4-file-paper" initial={{ opacity: 0, y: 20, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} onClick={e => e.stopPropagation()}><button type="button" className="w4-close" onClick={() => setActiveFile(null)} aria-label="Close file"><X/></button><small>{files[activeFile].type} · {files[activeFile].code}</small><h3 id="w4-file-dialog-title">{files[activeFile].title}</h3><p id="w4-file-dialog-description">{files[activeFile].copy}</p><span>{files[activeFile].tag}</span></motion.article></motion.div>}</AnimatePresence>
      </section>

      <section className="w4-field-guide" id="field-guide">
        <div className="w4-section-stamp"><span>04</span><i/> THE CAPTAIN'S FIELD GUIDE</div>
        <div className="w4-guide-heading"><p className="w4-redline">THREE NOTES FOR THE ROAD AHEAD</p><h2>Whatever the day brings,<br/><em>keep this close.</em></h2><p>Not instructions. Not expectations. Just a few reminders you can return to whenever you need them.</p></div>
        <div className="w4-guide-layout">
          <div className="w4-guide-tabs" role="tablist" aria-label="Personal reminders" aria-orientation="vertical">
            {reminders.map((item, index) => <button key={item.id} id={`w4-reminder-tab-${item.id}`} role="tab" aria-controls="w4-reminder-panel" tabIndex={activeReminder === index ? 0 : -1} aria-selected={activeReminder === index} className={activeReminder === index ? "active" : ""} onKeyDown={event => handleTabKey(event, index, reminders.length, setActiveReminder)} onClick={() => { setActiveReminder(index); setReminderCopyStatus("idle"); }}><span>{item.mark}</span><b>{item.label}</b><ArrowRight size={16}/></button>)}
          </div>
          <AnimatePresence mode="wait"><motion.article id="w4-reminder-panel" aria-labelledby={`w4-reminder-tab-${reminders[activeReminder].id}`} tabIndex={0} className="w4-guide-note" key={activeReminder} role="tabpanel" initial={reduced ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: .3 }}>
            <span className="w4-guide-kicker">FIELD NOTE · {reminders[activeReminder].mark}</span><div className="w4-guide-star">✦</div><h3>{reminders[activeReminder].title}</h3><p>{reminders[activeReminder].body}</p><div className="w4-guide-actions"><small>TAKE WHAT YOU NEED · LEAVE THE REST</small><div className="w4-guide-buttons"><button type="button" onClick={copyReminder} className="w4-copy-reminder" aria-live="polite" aria-atomic="true">{reminderCopyStatus === "copied" || reminderCopyStatus === "shared" ? <Check size={14}/> : <Copy size={14}/>} {reminderCopyStatus === "copied" ? "COPIED" : reminderCopyStatus === "shared" ? "SHARED" : reminderCopyStatus === "error" ? "COPY UNAVAILABLE" : "KEEP THIS NOTE"}</button><button type="button" onClick={shareReminder} className="w4-share-reminder"><Share2 size={14}/> SHARE NOTE</button><button type="button" onClick={() => window.print()} className="w4-print-reminder"><Printer size={14}/> PRINT NOTE</button></div></div>
          </motion.article></AnimatePresence>
        </div>
      </section>

      <section className="w4-softness">
        <div className="w4-soft-emblem">✦</div><p className="w4-redline">A REMINDER FOR THE ROAD AHEAD</p><h2>Your softness<br/>is not your <em>weakness.</em></h2><p>I hope you never feel that being gentle makes you any less strong. You can be caring, feminine and supportive, and still have courage, opinions and boundaries of your own. Those things can exist together. You don't have to become harder to be strong.</p><span className="w4-soft-rule"/> <small>STRENGTH AND SOFTNESS CAN EXIST IN THE SAME HEART.</small>
      </section>

      <section className="w4-finale">
        <div className="w4-finale-mark">★</div><div className="w4-finale-orbit" aria-hidden="true"><i/><i/><i/></div><div className="w4-section-stamp"><span>05</span><i/> THE NEXT CHAPTER</div><p className="w4-redline">A NOTE, JUST FOR YOU</p><h2>Tejaswinni,<br/><em>don't forget your strength.</em></h2><p className="w4-finale-copy">There are things I genuinely admire about you, even if I don't always know how to put them into words. I think there's strength in your maturity, in the way you can be soft and supportive, and in the person you are becoming. I hope you give yourself credit for those parts of you. You don't need a superpower or a shield for them to matter.</p><p className="w4-finale-line">You don't have to be a superhero to be strong.<br/><em>Just don't overlook the strength that's already yours.</em></p><button type="button" className="w4-final-button" onClick={() => { setFinalNoteStatus("idle"); setFinalNote(true); }} aria-haspopup="dialog"><Heart size={15}/> OPEN THE FINAL TRANSMISSION <ArrowRight size={15}/></button>
        <AnimatePresence>{finalNote && <motion.div className="w4-file-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setFinalNote(false)}><motion.article role="dialog" aria-modal="true" aria-labelledby="w4-final-dialog-title" aria-describedby="w4-final-dialog-description" className="w4-file-paper final-paper" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} onClick={e => e.stopPropagation()}><button type="button" className="w4-close" onClick={() => setFinalNote(false)} aria-label="Close note"><X/></button><small>FINAL TRANSMISSION · FOR TEJASWINNI</small><div className="w4-paper-star">★</div><h3 id="w4-final-dialog-title">A different kind of strength.</h3><p id="w4-final-dialog-description">A little reminder for you: you can be strong on the days you feel confident, and you can be gentle with yourself on the days you don't. You deserve patience, care and understanding, too. Keep being yourself, Tejaswinni. That's more than enough.</p><div className="w4-final-actions"><button type="button" onClick={copyFinalNote} className="w4-copy-reminder" aria-live="polite" aria-atomic="true">{finalNoteStatus === "copied" || finalNoteStatus === "shared" ? <Check size={14}/> : <Copy size={14}/>} {finalNoteStatus === "copied" ? "COPIED" : finalNoteStatus === "shared" ? "SHARED" : finalNoteStatus === "error" ? "COPY UNAVAILABLE" : "COPY THIS NOTE"}</button><button type="button" onClick={shareFinalNote} className="w4-share-reminder"><Share2 size={14}/> SHARE NOTE</button></div><span>ALWAYS ROOTING FOR YOU · END OF TRANSMISSION</span></motion.article></motion.div>}</AnimatePresence>
      </section>
      <footer className="w4-footer"><a href="#top" className="w4-footer-brand">★ <span>WORLD 04<small>THE STRENGTH WITHIN</small></span></a><span>AN UNOFFICIAL FAN-MADE TRIBUTE · NOT AFFILIATED WITH MARVEL</span><a href="#top" className="w4-back">BACK TO TOP ↑</a></footer>
    </main>
  );
}
