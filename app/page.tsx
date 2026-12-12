"use client";
/* eslint-disable react/no-unescaped-entities */
import { useState, useEffect, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Compass, Heart, Moon, Sun, X, Flower2, Sparkles } from "lucide-react";

const qualities = [
 {id:"conviction",number:"01",title:"A mind of her own",short:"CONVICTION",symbol:"",line:"There is courage in standing for what matters.",body:"Having your own thoughts, your own principles and the willingness to stand by them is a strength of its own. The way you care about fairness and the voices of women deserves to be celebrated — not because it needs applause, but because it matters."},
 {id:"maturity",number:"02",title:"The wisdom to understand",short:"MATURITY",symbol:"",line:"Growing up is not the same as growing hard.",body:"Maturity can be quiet. It can look like thinking before reacting, understanding that life has different sides, and making room for more than one perspective. It is a kind of strength that does not need to announce itself."},
 {id:"resilience",number:"03",title:"The courage to continue",short:"RESILIENCE",symbol:"",line:"A difficult chapter is still only a chapter.",body:"You do not have to turn every hard day into a victory story. Sometimes resilience is simply taking a breath, giving yourself time, and beginning again when you are ready. That counts, too."},
 {id:"softness",number:"04",title:"A heart that feels",short:"EMOTIONAL HONESTY",symbol:"",line:"Feeling deeply does not make you fragile.",body:"You can be composed and still have moments when everything feels a little heavier. You can be strong and still need comfort. Your emotions are not evidence against your strength; they are part of being human."},
 {id:"selfhood",number:"05",title:"Entirely, unapologetically you",short:"SELF-WORTH",symbol:"",line:"You do not have to become someone else.",body:"Your voice, your boundaries, your choices and the person you are becoming deserve space. You are allowed to change, to pause, to dream differently and to define your own version of a good life."}
];
const notes=[
 {label:"WHEN THE DAY FEELS HEAVY",title:"You can put the shield down.",body:"You do not have to be the capable one every minute. Take the time you need. Rest is not something you have to earn, and you never have to explain every quiet day."},
 {label:"WHEN YOU QUESTION YOURSELF",title:"Look at how far you have already come.",body:"You are still learning, still becoming and still allowed not to know everything. One uncertain moment cannot measure the whole of who you are."},
 {label:"WHEN THE WORLD GETS LOUD",title:"Keep room for your own voice.",body:"Listen to the world, but leave space for your own thoughts. The things you believe in, the boundaries you set and the choices you make deserve to be heard."}
];
const littleReminders=[{icon:"",title:"I notice that you have your own point of view.",body:"You do not seem interested in borrowing opinions just to fit in. I respect that."},{icon:"",title:"I admire what you choose to stand for.",body:"The way you care about fairness and women being heard is something I genuinely respect."},{icon:"",title:"Your maturity stands out.",body:"It is not about having every answer. It is about being thoughtful, seeing different sides and continuing to grow."},{icon:"",title:"You are allowed to be a work in progress.",body:"You do not owe anyone a perfectly sorted version of yourself. You get to learn at your own pace."},{icon:"",title:"You do not have to be strong on command.",body:"A difficult day does not take away from the person you are. You deserve room to just be human."},{icon:"",title:"Please do not lose what makes you you.",body:"Your voice, your choices and your individuality are worth holding on to."}];
const gardenFlowers=[{id:"rose",name:"A soft rose",meaning:"For the warmth you bring.",tone:"rose"},{id:"daisy",name:"A little daisy",meaning:"For the light in ordinary days.",tone:"daisy"},{id:"lavender",name:"Lavender",meaning:"For calm, even on busy days.",tone:"lavender"}];
const stars=[
 {id:"voice",x:18,y:25,label:"Her voice",detail:"The courage to stand for what matters."},
 {id:"mind",x:47,y:13,label:"Her perspective",detail:"The maturity to see beyond the obvious."},
 {id:"heart",x:76,y:31,label:"Her heart",detail:"The freedom to feel without apology."},
 {id:"will",x:32,y:65,label:"Her resolve",detail:"The strength to continue in her own time."},
 {id:"self",x:70,y:73,label:"Her own path",detail:"The right to become exactly who she wants to be."}
];

export default function WorldFour(){
 const [entered,setEntered]=useState(true);
 const [activeQuality,setActiveQuality]=useState(0);
 const [activeNote,setActiveNote]=useState(0);
 const [revealedStars,setRevealedStars]=useState<string[]>([]);
 const [activeStar,setActiveStar]=useState<string|null>(null);
 const [shieldActivated,setShieldActivated]=useState(false);
 const [finalOpen,setFinalOpen]=useState(false);
 const [pointer,setPointer]=useState({x:0,y:0});
 const [menuOpen,setMenuOpen]=useState(false);
 const [collected,setCollected]=useState<number[]>([]);
 const [activeReminder,setActiveReminder]=useState(0);\n const [bouquet,setBouquet]=useState<string[]>([]);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll();
 const progress=useSpring(scrollYProgress,{stiffness:90,damping:24,mass:.25});
 useEffect(()=>{if(!finalOpen)return;const old=document.body.style.overflow;document.body.style.overflow="hidden";const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape")setFinalOpen(false)};window.addEventListener("keydown",onKey);return()=>{document.body.style.overflow=old;window.removeEventListener("keydown",onKey)}},[finalOpen]);
 const handlePointer=(e:PointerEvent<HTMLDivElement>)=>{if(reduced)return;const r=e.currentTarget.getBoundingClientRect();setPointer({x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5})};
 const revealStar=(id:string)=>{setRevealedStars(p=>p.includes(id)?p:[...p,id]);setActiveStar(id)};
 const finalMessage="Tejaswinni,\n\nI made this little world because there are things about you that I genuinely admire and respect. Your maturity, the way you stand for what matters to you, your strength, and the fact that you can feel deeply and still keep being yourself.\n\nI hope you never feel that you have to be strong every second. You deserve patience on the difficult days, room to grow, and people who respect every side of you.\n\nYou do not need a shield to be someone worth admiring. Keep being you.\n\n— A little world made with admiration";
 return <main className="w4x" id="top">
  <motion.div className="w4x-progress" style={{scaleX:progress}}/><div className="w4x-noise"/><div className="w4x-grain"/>
  <header className="w4x-nav">
   <a className="w4x-brand" href="#top"><span className="brand-mark">04</span><span>WORLD <b>04</b><small>THE STRENGTH I SEE IN YOU</small></span></a>
   <nav className={menuOpen?"w4x-links open":"w4x-links"}><a href="#story" onClick={()=>setMenuOpen(false)}>THE INSPIRATION</a><a href="#garden" onClick={()=>setMenuOpen(false)}>THE LITTLE GARDEN</a><a href="#constellation" onClick={()=>setMenuOpen(false)}>HER CONSTELLATION</a><a href="#quiet" onClick={()=>setMenuOpen(false)}>THE QUIETER DAYS</a><a href="#finale" onClick={()=>setMenuOpen(false)}>THE DEDICATION</a></nav>
   <button className="w4x-menu" onClick={()=>setMenuOpen(v=>!v)} aria-label="Toggle navigation"><Compass size={18}/></button>
  </header>
  <section className="w4x-hero" onPointerMove={handlePointer}>
   <div className="hero-image"/><div className="hero-atmosphere"/><div className="hero-grid"/>
   <div className="hero-copy">
    <motion.div className="eyebrow" initial={false} animate={entered?{opacity:1,y:0}:{opacity:0,y:12}} transition={{duration:.8}}><span className="signal-dot"/> A LETTER IN THE FORM OF A WORLD <i/> FOR TEJASWINNI</motion.div>
    <motion.p className="hero-overline" initial={false} animate={entered?{opacity:1,y:0}:{opacity:0,y:16}} transition={{delay:.15,duration:.8}}>INSPIRED BY A HERO YOU ADMIRE</motion.p>
    <motion.h1 initial={false} animate={entered?{opacity:1,y:0,filter:"blur(0px)"}:{opacity:0,y:35,filter:"blur(8px)"}} transition={{delay:.22,duration:1,ease:[.16,1,.3,1]}}>THE STRENGTH<br/><em>I SEE IN YOU.</em></motion.h1>
    <motion.p className="hero-sub" initial={false} animate={entered?{opacity:1,y:0}:{opacity:0,y:18}} transition={{delay:.48,duration:.8}}>I didn't want to send you another ordinary compliment. I wanted to build a place that feels like you deserve to be seen: thoughtful, strong in your own way, and never reduced to just one thing.</motion.p>
    <motion.button className="enter-button" onClick={()=>{setEntered(true);document.getElementById("story")?.scrollIntoView({behavior:reduced?"auto":"smooth"})}} initial={false} animate={entered?{opacity:1,y:0}:{opacity:0,y:18}} transition={{delay:.68,duration:.8}}><span>ENTER THIS LITTLE UNIVERSE</span><i><ArrowDown size={16}/></i></motion.button>
    <motion.div className="hero-foot" initial={false} animate={entered?{opacity:1}:{opacity:0}} transition={{delay:.9}}><span>AN ORIGINAL WORLD · 04</span><span>MADE WITH ADMIRATION</span></motion.div>
   </div>
   <motion.div className="hero-art" style={{rotateY:pointer.x*9,rotateX:pointer.y*-8}} initial={false} animate={entered?{opacity:1,scale:1,rotateZ:0}:{opacity:0,scale:.8,rotateZ:-9}} transition={{duration:1.3,delay:.15,ease:[.16,1,.3,1]}}>
    <div className="shield-aura"/><div className="shield-orbit orbit-one"><i/><i/><i/></div><div className="shield-orbit orbit-two"/>
    <button className={shieldActivated?"shield-core active":"shield-core"} onClick={()=>setShieldActivated(v=>!v)} aria-pressed={shieldActivated} aria-label="Reveal the meaning of the shield"><span className="shield-metal"><span className="shield-ring r1"/><span className="shield-ring r2"/><span className="shield-ring r3"/><span className="shield-star">✦</span></span><span className="shield-glint"/></button>
    <div className="shield-label"><span>{shieldActivated?"THE SYMBOL IS A REMINDER":"A SYMBOL, NOT A DEFINITION"}</span><b>{shieldActivated?"YOU CARRY YOUR OWN STRENGTH":"TOUCH THE SHIELD"}</b></div><div className="hero-side-note">COURAGE · CHARACTER · HEART</div>
   </motion.div>
   <div className="hero-bottom-line"><span>SCROLL TO DISCOVER</span><span className="scroll-line"/></div>
  </section>

  <section className="w4x-prologue" id="story">
   <div className="prologue-image"/><div className="prologue-index">01 <i/> THE INSPIRATION</div>
   <div className="prologue-content"><p className="kicker">STEVE ROGERS · THE PERSON BEHIND THE SYMBOL</p><h2>It was never<br/>just about the <em>shield.</em></h2><p className="prologue-lead">What makes Steve Rogers memorable isn't only what he can do. It's the person he chooses to be — his convictions, his courage, and the way he stands by what he believes is right.</p><p className="prologue-copy">That is the part of Captain America I wanted to borrow for this world. Not the battles, not the costume, not the superpowers. The idea that character matters. And from there, this becomes something of its own: a small tribute to the qualities I admire in you.</p><div className="prologue-quote"><span>“</span><p>A symbol can inspire us. The person gives it meaning.</p><small>A THOUGHT FOR THIS WORLD</small></div></div>
   <div className="prologue-art"><div className="art-rings"/><div className="art-star">✳</div><span>THE PERSON BEHIND THE SYMBOL</span><b>CHARACTER<br/>OVER POWER.</b><small>WORLD 04 · TEJASWINNI</small></div>
  </section>

  <section className="w4x-qualities" id="qualities">
   <div className="section-heading"><p className="kicker">02 / THE THINGS I ADMIRE</p><h2>Strength has<br/><em>more than one shape.</em></h2><p>Not a list of expectations. Just a few qualities worth celebrating — and a reminder that you never have to display all of them at once.</p></div>
   <div className="quality-experience">
    <div className="quality-list" role="tablist" aria-label="Qualities to discover">{qualities.map((q,i)=><button key={q.id} role="tab" aria-selected={activeQuality===i} className={activeQuality===i?"selected":""} onClick={()=>setActiveQuality(i)}><span>{q.number}</span><b>{q.short}</b><i>{q.symbol}</i></button>)}</div>
    <AnimatePresence mode="wait"><motion.article className="quality-reveal" key={activeQuality} initial={reduced?false:{opacity:0,y:22,filter:"blur(7px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:-12,filter:"blur(5px)"}} transition={{duration:.55,ease:[.2,.8,.2,1]}}><span className="quality-watermark">{qualities[activeQuality].number}</span><div className="quality-symbol">{qualities[activeQuality].symbol}</div><p className="kicker">{qualities[activeQuality].short} · A QUALITY WORTH CELEBRATING</p><h3>{qualities[activeQuality].title}</h3><h4>{qualities[activeQuality].line}</h4><p>{qualities[activeQuality].body}</p><div className="quality-foot"><span>THE STRENGTH I SEE IN YOU</span><span>{qualities[activeQuality].number} / 05</span></div></motion.article></AnimatePresence>
   </div><div className="qualities-bottom"><span>EXPLORE AT YOUR OWN PACE</span><span>✳</span><span>EVERY SIDE DESERVES SPACE</span></div>
  </section>

  <motion.section className="w4x-love-notes" id="little-things" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true,amount:.16}} transition={{duration:1}}>
<div className="love-notes-heading"><p className="kicker">A NOTE I WANTED TO WRITE PROPERLY</p><h2>I hope you remember<br/><em>these little things.</em></h2><p>I kept coming back to the same things: the way you form your own opinions, the values you stand by, how thoughtfully you see things, and the fact that you are allowed to be soft as well as strong. I wanted each note to say something real, not just sound pretty.</p><div className="personal-signature">A SMALL COLLECTION OF THOUGHTS<br/>WRITTEN WITH YOU IN MIND</div></div>
<div className="petal-board"><div className="petal-board-top"><span>THINGS I WANTED YOU TO KNOW</span><span>{collected.length.toString().padStart(2,"0")} / 06 GATHERED</span></div><div className="petal-grid">{littleReminders.map((item,i)=><motion.button key={item.title} className={"petal-note "+(collected.includes(i)?"gathered":"")} onClick={()=>{setActiveReminder(i);setCollected(old=>old.includes(i)?old:[...old,i])}} whileHover={reduced?undefined:{y:-8,rotate:i%2?2:-2,scale:1.035}} whileTap={{scale:.96}}><span className="petal-number">0{i+1}</span><span className="petal-icon">{String(i+1).padStart(2,"0")}</span><b>{collected.includes(i)?"SAVED FOR YOU":"A THOUGHT I HAD"}</b><small>{item.title}</small></motion.button>)}</div><AnimatePresence mode="wait"><motion.div className="petal-unfold" key={activeReminder} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.35}}><span className="note-index">{String(activeReminder+1).padStart(2,"0")}</span><div><b>{littleReminders[activeReminder].title}</b><p>{littleReminders[activeReminder].body}</p></div></motion.div></AnimatePresence><div className="petal-board-foot">SIX THOUGHTS · WRITTEN WITH YOU IN MIND</div></div>
</motion.section>

  <section className="w4x-garden" id="garden">
   <div className="garden-backdrop"/><div className="garden-heading"><p className="kicker">A SMALL GARDEN, JUST BECAUSE</p><h2>Pick a little<br/><em>something lovely.</em></h2><p>There is no occasion needed for flowers. Choose a few, and watch a tiny bouquet come together.</p></div>
   <div className="garden-workbench"><div className="garden-bouquet" aria-live="polite"><div className="bouquet-ribbon">FOR TEJASWINNI</div><div className="bouquet-stems">{bouquet.length===0?<div className="bouquet-empty"><Flower2 size={26}/><span>YOUR BOUQUET WILL GROW HERE</span></div>:bouquet.map((id,i)=>{const flower=gardenFlowers.find(f=>f.id===id)!;return <motion.div key={i} className={"bouquet-flower "+flower.tone} initial={{opacity:0,y:35,scale:.4,rotate:-18}} animate={{opacity:1,y:0,scale:1,rotate:(i%2?9:-9)}} transition={{type:"spring",stiffness:180,damping:13}}><span className="bloom-core"/></motion.div>})}</div><p className="bouquet-caption">{bouquet.length===0?"A little space waiting for colour":bouquet.length===1?"One flower, chosen with care":bouquet.length+" little flowers, gathered just for you"}</p></div>
    <div className="garden-picker"><div className="garden-picker-top"><span>THE FLOWER TABLE</span><span>{bouquet.length} / 9 PICKED</span></div><p>Tap a flower to add it to the bouquet.</p><div className="flower-choices">{gardenFlowers.map(f=><button key={f.id} className={"flower-choice "+f.tone} onClick={()=>setBouquet(old=>old.length<9?[...old,f.id]:old)} disabled={bouquet.length>=9}><span className={"choice-bloom "+f.tone}><i/></span><b>{f.name}</b><small>{f.meaning}</small><em>ADD TO BOUQUET <span>+</span></em></button>)}</div><div className="garden-actions"><span>{bouquet.length>=9?"A full little bouquet.":"You can add up to nine flowers."}</span><button onClick={()=>setBouquet([])} disabled={!bouquet.length}>START AGAIN</button></div></div></div>
   <div className="garden-footnote"><Sparkles size={13}/> NO REASON NEEDED. JUST A LITTLE JOY.</div>
  </section>
\n  <section className="w4x-constellation" id="constellation">
   <div className="constellation-copy"><p className="kicker">03 / A MAP OF THE THINGS THAT MATTER</p><h2>A constellation<br/>all <em>her own.</em></h2><p>Five points. Five little reminders. Explore each star to reveal a quality that deserves its own place in the sky.</p>
    <div className="star-detail" aria-live="polite">{activeStar?<><span>DISCOVERED · {String(revealedStars.length).padStart(2,"0")} / 05</span><h3>{stars.find(s=>s.id===activeStar)?.label}</h3><p>{stars.find(s=>s.id===activeStar)?.detail}</p></>:<><span>THE SKY IS WAITING</span><h3>Choose a star.</h3><p>Tap any point of light to reveal its meaning.</p></>}</div><div className="constellation-progress"><span style={{width:(revealedStars.length*20)+"%"}}/></div>
   </div>
   <div className="star-map" aria-label="Interactive constellation map"><div className="star-map-nebula"/><svg className="star-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M18 25 L47 13 L76 31 L70 73 L32 65 Z"/></svg>
    {stars.map((s,i)=><button key={s.id} className={"map-star "+(revealedStars.includes(s.id)?"found ":"")+(activeStar===s.id?"current":"")} style={{left:s.x+"%",top:s.y+"%",animationDelay:(i*.35)+"s"}} onClick={()=>revealStar(s.id)} aria-label={"Discover "+s.label}><i/><span>{revealedStars.includes(s.id)?"DISCOVERED":s.label.toUpperCase()}</span></button>)}
    <div className="map-coordinate">DECLINATION 04° · TEJASWINNI</div><div className="map-crosshair cross-a"/><div className="map-crosshair cross-b"/>
   </div>
  </section>

  <section className="w4x-quiet" id="quiet">
   <div className="quiet-backdrop"/><div className="quiet-top"><p className="kicker">04 / FOR THE DAYS THAT FEEL DIFFERENT</p><span>NO ONE HAS TO BE STRONG EVERY MOMENT</span></div>
   <div className="quiet-content"><p className="quiet-eyebrow">A LITTLE SPACE TO BREATHE</p><h2>Even the strongest<br/>hearts need <em>quiet.</em></h2><p className="quiet-intro">There is no weakness in having a day when things feel heavier. You can feel everything, take your time and still be every bit as strong as you are.</p>
    <div className="note-selector" role="tablist" aria-label="Gentle reminders">{notes.map((n,i)=><button key={n.label} role="tab" aria-selected={activeNote===i} className={activeNote===i?"active":""} onClick={()=>setActiveNote(i)}>0{i+1}<span>{n.label}</span></button>)}</div>
    <AnimatePresence mode="wait"><motion.div className="quiet-note" key={activeNote} initial={reduced?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.4}}><span>{notes[activeNote].label}</span><h3>{notes[activeNote].title}</h3><p>{notes[activeNote].body}</p></motion.div></AnimatePresence>
   </div><div className="quiet-foot"><span>FEEL WHAT YOU FEEL.</span><span>TAKE THE TIME YOU NEED.</span><span>YOU ARE STILL YOU.</span></div>
  </section>

  <motion.section className="w4x-admiration" id="admiration" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.9}}>
<div className="admiration-heading"><p className="kicker">A PORTRAIT IN THE QUALITIES I ADMIRE</p><h2>Not perfection.<br/><em>Just the real you.</em></h2><p>Admiration feels most honest when it makes room for the whole person — not an imagined version who is always smiling, always certain, or always strong.</p></div>
<div className="admiration-gallery">
<article className="admire-piece piece-large"><div className="piece-art art-voice"><span>01</span><div className="art-orbit">01</div><small>HER VOICE</small></div><div className="piece-copy"><span>THE COURAGE TO CARE</span><h3>Conviction looks beautiful on you.</h3><p>The way you care about fairness and women's voices says something meaningful about what matters to you. Keep that part of yourself loud, thoughtful and free.</p></div></article>
<article className="admire-piece"><div className="piece-art art-wisdom"><span>02</span><div className="art-moon">02</div><small>HER PERSPECTIVE</small></div><div className="piece-copy"><span>QUIET MATURITY</span><h3>A thoughtful mind.</h3><p>There is something special about someone who makes space for perspective, growth and understanding.</p></div></article>
<article className="admire-piece"><div className="piece-art art-heart"><span>03</span><div className="art-heart-shape">03</div><small>HER HUMANITY</small></div><div className="piece-copy"><span>THE FREEDOM TO FEEL</span><h3>Every feeling belongs.</h3><p>You never need to hide a difficult day to prove that you are strong. Being human is not a flaw in your story.</p></div></article>
<article className="admire-piece"><div className="piece-art art-growth"><span>04</span><div className="art-flower">04</div><small>HER OWN JOURNEY</small></div><div className="piece-copy"><span>ALWAYS BECOMING</span><h3>Your pace. Your story.</h3><p>You are allowed to evolve, change your mind, protect your peace and choose the life that feels right to you.</p></div></article>
</div>
<div className="admiration-signoff"><span>✦</span><p>There is no need to be a hero every day.<br/><em>Being yourself is already worth celebrating.</em></p><span>✦</span></div>
</motion.section>
<section className="w4x-voice" id="voice">
   <div className="voice-art"><div className="voice-sun"/><div className="voice-horizon"/><div className="voice-quote">“</div><span>HER VOICE · HER CHOICES · HER WORLD</span></div>
   <div className="voice-content"><p className="kicker">05 / STANDING FOR WHAT MATTERS</p><h2>A voice that<br/><em>deserves to be heard.</em></h2><p>There is something admirable about caring enough to stand for fairness, to support other women, and to believe that respect should never be optional. Having a voice matters. So does knowing that your voice belongs to you.</p><div className="voice-principles"><div><span>01</span><b>Speak with conviction.</b></div><div><span>02</span><b>Make room for every voice.</b></div><div><span>03</span><b>Never shrink your values.</b></div></div></div>
  </section>

  <section className="w4x-field"><div className="field-head"><p className="kicker">06 / A SMALL FIELD GUIDE</p><h2>Keep these close.<br/><em>On your own terms.</em></h2><p>Not instructions. Not expectations. Just words you can return to whenever they feel useful.</p></div>
   <div className="field-grid"><article><span>FIELD NOTE 01</span><Moon/><h3>Rest is allowed.</h3><p>You do not have to earn a pause. You are allowed to stop, breathe and take care of yourself.</p></article><article><span>FIELD NOTE 02</span><Compass/><h3>Trust your compass.</h3><p>Stay curious, keep learning, and leave room for the perspective that feels true to you.</p></article><article><span>FIELD NOTE 03</span><Sun/><h3>Keep becoming.</h3><p>You can change your mind, choose a new direction and grow at a pace that belongs to you.</p></article></div>
  </section>

  <section className="w4x-finale" id="finale"><div className="finale-backdrop"/><div className="finale-content"><p className="kicker">07 / THE FINAL TRANSMISSION</p><div className="finale-emblem">04</div><h2>The strength I see<br/><em>in you.</em></h2><p>Not because you have to be strong all the time. Not because you never feel uncertain. But because there is so much worth admiring in the person you are — your mind, your convictions, your maturity, your courage and your heart.</p><p className="finale-last">You deserve to be appreciated on the bright days, the difficult days, and all the ordinary days in between.</p><button className="finale-button" onClick={()=>setFinalOpen(true)}><Heart size={16}/> OPEN A PERSONAL NOTE <ArrowUpRight size={16}/></button></div><div className="finale-footer"><span>WORLD 04 · THE STRENGTH I SEE IN YOU</span><span>MADE WITH RESPECT & ADMIRATION</span></div></section>
  <footer className="w4x-footer"><a href="#top">WORLD 04</a><span>INSPIRED BY A HERO SHE LOVES · CREATED FOR HER</span><a href="#top">BACK TO THE BEGINNING ↑</a></footer>
  <AnimatePresence>{finalOpen&&<motion.div className="final-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setFinalOpen(false)}><motion.article role="dialog" aria-modal="true" aria-labelledby="final-title" className="final-paper" initial={{opacity:0,y:28,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:15}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setFinalOpen(false)} aria-label="Close"><X/></button><span className="kicker">A PERSONAL NOTE · JUST FOR YOU</span><div className="paper-star">A PERSONAL LETTER</div><h3 id="final-title">For Tejaswinni.</h3><p>{finalMessage}</p><small>END OF TRANSMISSION · KEEP BEING YOU</small></motion.article></motion.div>}</AnimatePresence>
 </main>
}
