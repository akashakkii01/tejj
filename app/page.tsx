"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, Heart, Sparkles, X } from "lucide-react";

const powers = [
  {name:"Quiet Strength",mark:"✧",line:"A strength that doesn't need to be loud.",note:"There is a kind of strength that doesn't need an audience. It lives in the way someone keeps showing up, keeps learning, and keeps moving forward. I hope you recognise that strength in yourself, Tejaswinni."},
  {name:"Grace",mark:"❋",line:"Softness is not the opposite of strength.",note:"You can be gentle and still have a strong spirit. You can care deeply and still have your own boundaries. Never let the world convince you that being soft makes you any less powerful."},
  {name:"Wisdom",mark:"◇",line:"The power to understand beyond the obvious.",note:"Maturity isn't about having every answer. It's in the thought you give to things, the perspective you build, and the way you learn from life. That's a quality I genuinely admire in you."},
  {name:"Compassion",mark:"♡",line:"A heart can be a force of its own.",note:"There is beauty in someone who makes room for understanding. Kindness doesn't have to be grand to matter. Sometimes its quietest forms leave the deepest impression."},
  {name:"Becoming",mark:"✦",line:"Your story is still beautifully unfolding.",note:"You don't have to be the finished version of yourself. You are allowed to change your mind, take your time, rest, begin again and become whoever you want to be."}
];

export default function WorldFour(){
 const [active,setActive]=useState(0); const [shield,setShield]=useState(false); const [note,setNote]=useState(false); const reduced=useReducedMotion();
 return <main className="w4">
  <div className="w4-noise"/>
  <section className="w4-hero" id="top">
   <div className="w4-stars">{Array.from({length:34},(_,i)=><i key={i} style={{left:`${(i*37.7)%100}%`,top:`${(i*61.3)%100}%`,animationDelay:`${i%8*.7}s`}}/>)}</div>
   <motion.div className="w4-hero-copy" initial={reduced?false:{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:1}}>
    <span className="w4-kicker"><i/> WORLD 04 · A TRIBUTE TO TEJASWINNI <i/></span>
    <p className="w4-overline">IN A MULTIVERSE OF EXTRAORDINARY HEROES</p>
    <h1>HER POWER,<br/><em>HER UNIVERSE.</em></h1>
    <p className="w4-lead">Every universe has its heroes. This one celebrates a strength that is beautifully, unmistakably her own.</p>
    <a className="w4-cta" href="#powers">DISCOVER HER POWERS <span><ArrowDown size={16}/></span></a>
   </motion.div>
   <motion.div className="w4-emblem" initial={reduced?false:{opacity:0,scale:.7,rotate:-15}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.4,delay:.2}}><div className="w4-orbit one"/><div className="w4-orbit two"/><div className="w4-core"><b>✧</b><span>TW</span></div><small>ONE OF ONE · EARTH 616</small></motion.div>
   <div className="w4-hero-foot"><span>MADE WITH CARE, FOR YOU</span><span>TEJASWINNI · 04</span></div>
  </section>
  <section className="w4-intro"><span className="w4-index">THE IDEA · 01</span><div><span className="w4-kicker dark">A DIFFERENT KIND OF HERO STORY</span><h2>Not every superpower<br/>needs to <em>look like one.</em></h2><p>Some powers live in a person's character — in her courage, her perspective, her softness and the way she keeps becoming herself. This world is a little reminder of those things.</p></div><span className="w4-flower">✳</span></section>
  <section className="w4-powers" id="powers"><div className="w4-heading"><span className="w4-kicker"><i/> CHAPTER 01 · HER INNER UNIVERSE <i/></span><h2>Five powers.<br/><em>One extraordinary girl.</em></h2><p>Choose a constellation. Each one holds a little thought I wanted you to know.</p></div>
   <div className="w4-power-layout"><div className="w4-power-list">{powers.map((p,i)=><motion.button key={p.name} className={active===i?"chosen":""} onClick={()=>setActive(i)} whileHover={{x:5}}><small>0{i+1}</small><span>{p.mark}</span><div><b>{p.name}</b><em>{p.line}</em></div><ArrowRight size={16}/></motion.button>)}</div>
    <AnimatePresence mode="wait"><motion.article className="w4-reveal" key={active} initial={{opacity:0,y:15,filter:"blur(5px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:-8}} transition={{duration:.35}}><small>A LITTLE THOUGHT FOR YOU · 0{active+1}</small><h3>{powers[active].name}</h3><p>{powers[active].note}</p><span>✧</span></motion.article></AnimatePresence>
   </div>
  </section>
  <section className="w4-captain"><div className="w4-shield-scene"><div className="w4-shield-glow"/><button className={shield?"awake":""} onClick={()=>setShield(v=>!v)} aria-label="Reveal the shield's message"><i/><b>★</b></button><small>{shield?"A LEGACY OF COURAGE":"TOUCH THE SHIELD"}</small></div><div className="w4-captain-copy"><span className="w4-kicker dark">CHAPTER 02 · A HERO SHE LOVES</span><p className="w4-captain-label">THE FIRST AVENGER · STEVE ROGERS</p><h2>It's not the shield<br/>that makes a hero.</h2><p>Steve Rogers reminds us that heroism isn't measured only by strength. It's also about courage, integrity, standing by what matters and staying true to yourself.</p><blockquote>Sometimes the bravest thing is simply choosing to stay kind, even when life asks a lot of you.</blockquote><p className="personal">And Tejaswinni, that's the kind of strength this little universe wanted to celebrate in you.</p>{shield&&<motion.div className="w4-shield-note" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>A shield can protect a hero. Character is what makes one. <Sparkles size={15}/></motion.div>}</div></section>
  <section className="w4-soft"><span className="w4-kicker"><i/> CHAPTER 03 · A REMINDER <i/></span><h2>You can be strong<br/><em>and still be soft.</em></h2><p>You don't have to carry everything. You don't have to prove anything every day. You deserve the same gentleness, patience and understanding that you give to the world around you.</p><span className="soft-star">✧</span></section>
  <section className="w4-ending"><span className="w4-kicker dark">A NOTE, JUST FOR YOU</span><b className="end-star">✧</b><h2>For Tejaswinni,</h2><p>In a universe full of heroes with extraordinary abilities, I hope you never overlook the beautiful strength you already carry. Your maturity, your gentle spirit and your own way of seeing the world are worth celebrating.</p><p className="end-emphasis">You don't need to be anyone else's version of a hero.<br/><em>Your story belongs to you.</em></p><button className="w4-note-btn" onClick={()=>setNote(true)}><Heart size={15}/> OPEN ONE LAST LITTLE NOTE <ArrowRight size={15}/></button>
   <AnimatePresence>{note&&<motion.div className="w4-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setNote(false)}><motion.div className="w4-paper" initial={{opacity:0,y:20,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:10}} onClick={e=>e.stopPropagation()}><button onClick={()=>setNote(false)} aria-label="Close"><X/></button><small>✧ A LITTLE NOTE FOR YOU ✧</small><h3>Keep being you.</h3><p>May you always have the courage to choose your own path, the space to rest when you need it, and a thousand reasons to smile along the way.</p><span>WITH WARMTH · ALWAYS ROOTING FOR YOU</span></motion.div></motion.div>}</AnimatePresence>
  </section>
  <footer className="w4-footer"><span>WORLD 04 · THE POWER WITHIN</span><span>CREATED FOR TEJASWINNI ♡</span><a href="#top"><ArrowLeft size={14}/> BACK TO THE BEGINNING</a></footer>
 </main>
}