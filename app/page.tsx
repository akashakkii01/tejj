"use client";
import { useEffect, useRef, useState } from "react";
import "./world-four-hero.css";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Heart, X } from "lucide-react";

const qualities = [
 {name:"Independent Mind",line:"You can listen to the world and still think for yourself.",body:"I admire that you have your own perspective. You can hear different sides, ask your own questions, and decide what feels right to you. That kind of independent thinking deserves space and respect."},
 {name:"Maturity",line:"Maturity is knowing when to listen, learn, and stand firm.",body:"What I admire about maturity is not having every answer. It is being willing to understand another point of view, reflect on it, and still have the confidence to make your own choices."},
 {name:"Strength",line:"Strength can be steady, quiet, and completely your own.",body:"Being strong does not mean carrying everything alone or acting unbothered. It can mean trying again, speaking honestly, setting a boundary, or giving yourself permission to rest."},
 {name:"Kindness & Empathy",line:"A kind heart can be gentle without being unguarded.",body:"There is something special about caring how your words and actions affect others. I hope you always keep that kindness, while remembering that your own feelings and boundaries matter just as much."},
 {name:"Self-Respect",line:"Never make yourself smaller to earn a place.",body:"Your values, choices, hopes, and voice deserve respect. You should never have to lose yourself, hide what matters to you, or prove your worth to be treated with care."}
];
const notes = [
 ["I admire the way you think for yourself.","You do not need to agree with everyone to belong. Keep asking questions, forming your own thoughts, and trusting the perspective that is uniquely yours."],
 ["You make room for what is fair.","Keep caring about what is fair. Keep making space for your own voice and the voices around you. And never feel that being kind means giving up your boundaries."],
 ["Your perspective has a quiet kind of depth.","You seem willing to pause, consider more than one side, and understand before deciding. That kind of thoughtfulness is easy to overlook, but it deserves to be appreciated."],
 ["You are allowed to keep becoming.","You do not need a finished plan for your life. Change your mind, learn, make mistakes, begin again. Becoming yourself is a journey, not a deadline."],
 ["You do not owe the world strength every day.","Some days are simply heavier. You can pause, feel tired, ask for space, and let yourself be cared for. Rest does not take away your strength."],
 ["Keep the things that make you unmistakably you.","Keep your curiosity, your opinions, your kindness, and your boundaries. Let yourself grow without feeling that you have to become anyone other than yourself."]
];
const stars = [
 ["YOUR MIND","Curiosity with a point of view.","Keep asking questions, exploring ideas, and forming opinions that are genuinely your own."],
 ["YOUR VOICE","The courage to speak honestly.","Your thoughts deserve to be heard. You can be considerate of others without silencing yourself."],
 ["YOUR HEART","Kindness with boundaries.","Care deeply, but remember that your own peace and feelings deserve the same care you give to others."],
 ["YOUR COURAGE","The strength to begin again.","You do not need to have every step figured out. Small steps, difficult choices, and fresh starts all count."],
 ["YOUR PATH","A life that feels like yours.","There is no single timeline you have to follow. Let your choices reflect your values, hopes, and the person you want to become."]
];
const reminders = [
 ["WHEN THE DAY FEELS HEAVY","You can set some things down.","You do not have to figure everything out today. Breathe, take one small step, and let rest be enough. One difficult day can never define your whole story."],
 ["WHEN YOU QUESTION YOURSELF","Remember how far you have already come.","Think of everything you have already made it through. Give yourself credit for the lessons, the little victories, and the person you are still becoming."],
 ["WHEN THE WORLD GETS LOUD","Let your own compass guide you.","Stay open to learning and listening, but do not lose yourself in the noise. Your values, boundaries, hopes, and choices deserve to be heard."]
];

function HeroAtmosphere(){
 const canvasRef=useRef<HTMLCanvasElement|null>(null);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width=0,height=0,frame=0,raf=0,dpr=1;
  const pointer={x:-1000,y:-1000,tx:-1000,ty:-1000};
  const rand=(a:number,b:number)=>a+Math.random()*(b-a);
  const stars=Array.from({length:window.innerWidth<700?92:170},()=>({x:Math.random(),y:Math.random(),r:rand(.35,1.5),a:rand(.18,.82),phase:rand(0,6.28),speed:rand(.35,1.4)}));
  const motes=Array.from({length:window.innerWidth<700?34:68},()=>({x:Math.random(),y:Math.random(),r:rand(1,3.2),vx:rand(-.00022,.00022),vy:rand(-.00042,-.00008),phase:rand(0,6.28),hue:Math.random()>.5?38:345}));
  const petals=Array.from({length:window.innerWidth<700?13:25},()=>({x:Math.random(),y:Math.random(),size:rand(3,8),rot:rand(0,6.28),spin:rand(-.014,.014),fall:rand(.00016,.00042),sway:rand(0,6.28),depth:rand(.45,1.2)}));
  const comets=Array.from({length:3},()=>({x:rand(-.4,.8),y:rand(.05,.55),life:rand(0,1),speed:rand(.002,.004),len:rand(55,125)}));
  const resize=()=>{const r=canvas.getBoundingClientRect();width=r.width;height=r.height;dpr=Math.min(devicePixelRatio||1,1.6);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)};
  const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();pointer.tx=e.clientX-r.left;pointer.ty=e.clientY-r.top};
  const leave=()=>{pointer.tx=-1000;pointer.ty=-1000};
  const draw=()=>{
   frame++;pointer.x+=(pointer.tx-pointer.x)*.045;pointer.y+=(pointer.ty-pointer.y)*.045;ctx.clearRect(0,0,width,height);
   // Fine star field with connected glints near the pointer.
   const points:{x:number,y:number}[]=[];
   for(const s of stars){const x=s.x*width,y=s.y*height,tw=reduced?1:.58+.42*Math.sin(frame*.022*s.speed+s.phase),dx=x-pointer.x,dy=y-pointer.y,d=Math.hypot(dx,dy),boost=d<155?1+(1-d/155)*2.5:1;
    ctx.beginPath();ctx.fillStyle="rgba(255,239,211,"+(s.a*tw)+")";ctx.shadowBlur=5*boost;ctx.shadowColor="#f4d8a6";ctx.arc(x,y,s.r*boost,0,Math.PI*2);ctx.fill();if(d<145)points.push({x,y});
   }
   ctx.shadowBlur=0;
   if(points.length>1){for(let i=0;i<Math.min(points.length,18);i++){const a=points[i],b=points[(i+5)%points.length];ctx.beginPath();ctx.strokeStyle="rgba(236,211,166,.12)";ctx.lineWidth=.7;ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
   // Floating fireflies and warm drifting embers.
   for(const m of motes){if(!reduced){m.x+=m.vx+Math.sin(frame*.012+m.phase)*.00012;m.y+=m.vy;if(m.y<-.03||m.x<-.03||m.x>1.03){m.x=Math.random();m.y=1.03}}
    const x=m.x*width,y=m.y*height,pulse=.45+.55*Math.sin(frame*.035+m.phase),g=ctx.createRadialGradient(x,y,0,x,y,m.r*8);g.addColorStop(0,m.hue===38?"rgba(255,221,151,.95)":"rgba(255,190,202,.8)");g.addColorStop(1,"rgba(255,207,160,0)");ctx.fillStyle=g;ctx.globalAlpha=.35+pulse*.55;ctx.beginPath();ctx.arc(x,y,m.r*8,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
   }
   // Petals float at different depths with a gentle spiral.
   for(const p of petals){if(!reduced){p.y+=p.fall*p.depth;p.x+=Math.sin(frame*.009+p.sway)*.00048*p.depth;p.rot+=p.spin;if(p.y>1.06){p.y=-.06;p.x=Math.random()}}
    const x=p.x*width,y=p.y*height;ctx.save();ctx.translate(x,y);ctx.rotate(p.rot);ctx.scale(p.depth,p.depth);const grad=ctx.createLinearGradient(-p.size,-p.size,p.size,p.size);grad.addColorStop(0,"rgba(255,231,213,.9)");grad.addColorStop(1,"rgba(196,132,145,.25)");ctx.fillStyle=grad;ctx.shadowBlur=9;ctx.shadowColor="#f4c5bc";ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*1.25,-p.size*.35,p.size*.85,p.size*.75,0,p.size);ctx.bezierCurveTo(-p.size*.85,p.size*.75,-p.size*1.25,-p.size*.35,0,-p.size);ctx.fill();ctx.restore();
   }
   // Occasional shooting stars sweep diagonally across the sky.
   for(const c of comets){if(!reduced){c.life+=c.speed;if(c.life>1){c.life=0;c.x=rand(-.35,.65);c.y=rand(.04,.5)}}
    if(c.life>.02&&c.life<.22){const t=(c.life-.02)/.2,x=(c.x+t*.72)*width,y=(c.y+t*.36)*height,alpha=Math.sin(Math.PI*t)*.8;const grad=ctx.createLinearGradient(x-c.len,y-c.len*.5,x,y);grad.addColorStop(0,"rgba(255,224,174,0)");grad.addColorStop(1,"rgba(255,239,207,"+alpha+")");ctx.strokeStyle=grad;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-c.len,y-c.len*.5);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle="rgba(255,245,220,"+alpha+")";ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fill()}
   }
   // Soft moving light blooms.
   const bloom=ctx.createRadialGradient(width*(.18+.04*Math.sin(frame*.003)),height*.34,0,width*.2,height*.35,width*.48);bloom.addColorStop(0,"rgba(107,151,184,.11)");bloom.addColorStop(1,"rgba(107,151,184,0)");ctx.fillStyle=bloom;ctx.fillRect(0,0,width,height);
   if(!reduced)raf=requestAnimationFrame(draw);
  };
  resize();draw();if(!reduced){window.addEventListener("resize",resize);canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerleave",leave)}
  return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);canvas.removeEventListener("pointermove",move);canvas.removeEventListener("pointerleave",leave)};
 },[]);
 return <><canvas ref={canvasRef} className="w4-ref-atmosphere" aria-hidden="true"/><div className="w4-ref-light-ribbons" aria-hidden="true"><i/><i/><i/></div><div className="w4-ref-moon-halo" aria-hidden="true"/></>;
}

export default function WorldFour(){
 const [quality,setQuality]=useState(0),[note,setNote]=useState(0),[star,setStar]=useState(-1),[reminder,setReminder]=useState(0),[personalNote,setPersonalNote]=useState(false),[copied,setCopied]=useState(false),[steveNote,setSteveNote]=useState(false),[shieldTapped,setShieldTapped]=useState(false);
 const reduced=useReducedMotion();
 const scratchCanvasRef=useRef<HTMLCanvasElement|null>(null);
 useEffect(()=>{
  const canvas=scratchCanvasRef.current;if(!canvas)return;
  const paintCover=()=>{const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);const ctx=canvas.getContext("2d");if(!ctx)return;ctx.setTransform(dpr,0,0,dpr,0,0);const g=ctx.createLinearGradient(0,0,rect.width,rect.height);g.addColorStop(0,"#263c4c");g.addColorStop(.48,"#142b3b");g.addColorStop(1,"#091a29");ctx.fillStyle=g;ctx.fillRect(0,0,rect.width,rect.height);const glow=ctx.createRadialGradient(rect.width*.5,rect.height*.45,4,rect.width*.5,rect.height*.45,rect.width*.58);glow.addColorStop(0,"rgba(224,190,128,.24)");glow.addColorStop(1,"rgba(224,190,128,0)");ctx.fillStyle=glow;ctx.fillRect(0,0,rect.width,rect.height);for(let n=0;n<115;n++){const x=(n*73%997)/997*rect.width,y=(n*139%991)/991*rect.height;ctx.fillStyle=n%4===0?"rgba(244,218,170,.55)":"rgba(255,255,255,.13)";ctx.beginPath();ctx.arc(x,y,n%4===0?1.25:.65,0,Math.PI*2);ctx.fill()}ctx.strokeStyle="rgba(225,197,148,.52)";ctx.lineWidth=1;ctx.strokeRect(15,15,rect.width-30,rect.height-30);ctx.textAlign="center";ctx.fillStyle="#f3dfbd";ctx.font="600 10px Manrope, sans-serif";ctx.letterSpacing="3px";ctx.fillText("A LITTLE SURPRISE FOR YOU",rect.width/2,rect.height*.43);ctx.fillStyle="#fff0d3";ctx.font="600 9px Manrope, sans-serif";ctx.letterSpacing="2px";ctx.fillText("MADE WITH ADMIRATION",rect.width/2,rect.height*.53);ctx.fillStyle="rgba(245,225,194,.78)";ctx.font="600 8px Manrope, sans-serif";ctx.letterSpacing="2px";ctx.fillText("SCRATCH TO REVEAL",rect.width/2,rect.height*.62)};
  paintCover();const observer=new ResizeObserver(paintCover);observer.observe(canvas);return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>(".w4-ref");if(!root)return;
  const sections=Array.from(root.querySelectorAll<HTMLElement>("section"));
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("w4-in-view");observer.unobserve(entry.target)}
   });
  },{threshold:.12,rootMargin:"0px 0px -7% 0px"});
  sections.forEach(section=>observer.observe(section));
  const onPointer=(event:PointerEvent)=>{
   if(window.matchMedia("(pointer:fine)").matches){
    const bounds=root.getBoundingClientRect();
    root.style.setProperty("--w4-pointer-x",((event.clientX-bounds.left)/Math.max(bounds.width,1)*100)+"%");
    root.style.setProperty("--w4-pointer-y",((event.clientY-bounds.top)/Math.max(bounds.height,1)*100)+"%");
   }
  };
  root.addEventListener("pointermove",onPointer,{passive:true});
  return()=>{observer.disconnect();root.removeEventListener("pointermove",onPointer)};
 },[]);
 const finalText="I made this little world because there are things about you I genuinely admire: your independent mind, your values, your maturity, and the way you can feel deeply while still being true to yourself. I hope you never feel you have to be strong every second. You deserve patience on difficult days, room to grow, and people who respect every side of you. You do not need to be anyone’s idea of perfect. Your strength is allowed to look like you. Keep being wonderfully, unapologetically you. — Made with genuine admiration";
 const copy=async()=>{try{await navigator.clipboard.writeText(finalText);setCopied(true)}catch{setCopied(false)}};
 return <main className="w4-ref" id="top">
  <section className="w4-ref-hero"><Image className="w4-ref-hero-art" src="/Moonlit%20Captain%20America%20Garden.png" alt="" fill priority unoptimized sizes="100vw"/><HeroAtmosphere/><div className="w4-ref-hero-shade"/><div className="w4-ref-hero-content">
   <div className="w4-ref-world"><span>04</span><div>WORLD 04<small>A LITTLE TRIBUTE TO YOU</small></div></div>
   <p className="w4-ref-kicker">A LITTLE WORLD, MADE WITH ADMIRATION</p><p className="w4-ref-eyebrow">INSPIRED BY THE HERO YOU ADMIRE</p>
   <h1><span className="w4-ref-title-main">THE STRENGTH</span><br/><em>I SEE IN YOU.</em></h1><p className="w4-ref-lead">I made this little world because a simple compliment didn’t feel like enough. I wanted to celebrate the person you are — your thoughtful mind, your maturity, your strength, and the quiet ways you stay true to yourself. Not as an ideal to live up to, but as someone worthy of being appreciated exactly as she is.</p>
   <a className="w4-ref-enter" href="#steve">WITH RESPECT, ALWAYS <span><ArrowDown size={17}/></span></a><div className="w4-ref-hero-foot"><span>CREATED WITH THOUGHT, DOWN TO EVERY DETAIL</span><span>SOME PEOPLE DESERVE TO BE CELEBRATED.</span></div>
  </div></section>
  <section className="w4-ref-steve" id="steve">
   <div className="w4-ref-steve-backdrop" aria-hidden="true"><span>THE FIRST AVENGER</span><i/><b/></div>
   <div className="w4-ref-steve-topline"><span className="w4-ref-steve-index">01</span><span className="w4-ref-steve-top-rule"/><span className="w4-ref-steve-topname">A LITTLE PLACE FOR A HERO YOU LIKE</span><span className="w4-ref-steve-star">✦</span></div>
   <div className="w4-ref-steve-stage">
    <div className="w4-ref-steve-copy">
     <p className="w4-ref-overline">I REMEMBERED THIS IS ONE OF YOUR FAVOURITES</p>
     <h2>Not every hero<br/>wears a <em>crown.</em></h2>
     <p className="w4-ref-steve-lead">Some heroes stay with us long after the story ends.</p>
     <p>I remembered that Captain America is a character you like, so I wanted him to have a little moment in this world too. I will not pretend to know which part of his story means the most to you. This is simply one small detail I remembered — because the things that make you smile deserve a place here.</p>
     <div className="w4-ref-steve-quote"><span>✧</span><blockquote>“I can do this all day.”</blockquote><small>STEVE ROGERS · A LITTLE NOD TO YOUR FAVOURITE</small></div>
     <button className="w4-ref-steve-note-trigger" type="button" aria-expanded={steveNote} onClick={()=>setSteveNote(v=>!v)}><span>{steveNote?"CLOSE THIS LITTLE NOTE":"WHY THIS LITTLE CORNER EXISTS"}</span><i>{steveNote?"−":"＋"}</i></button>
     {steveNote&&<div className="w4-ref-steve-note" role="status"><span>✦</span><p>I remembered you like Captain America. That may seem like a small thing, but I wanted the little things you share and enjoy to matter here too. So I saved a place for him in this world — not because I know your reasons, but because I wanted you to find a familiar favourite waiting for you.</p></div>}
    </div>
    <div className="w4-ref-steve-visual">
     <div className="w4-ref-steve-orbit w4-ref-steve-orbit-a"/><div className="w4-ref-steve-orbit w4-ref-steve-orbit-b"/>
     <div className="w4-ref-steve-image-frame w4-ref-steve-scratch-frame">
      <Image src="/Tejaswinni_%20Captain%20America%20at%20Sunset.png" alt="Tejaswinni imagined as a Captain America-inspired hero" fill unoptimized sizes="(max-width:700px) 100vw,50vw"/>
      <div className="w4-ref-steve-image-shade"/>
      <span className="w4-ref-steve-scratch-name" aria-hidden="true">Tejaswinni</span>
      <canvas ref={scratchCanvasRef} className="w4-ref-steve-scratch-canvas" aria-label="Scratch this cover with your finger to reveal Tejaswinni's hero portrait" onPointerDown={(e)=>{const c=e.currentTarget,ctx=c.getContext("2d");if(!ctx)return;c.setPointerCapture(e.pointerId);const r=c.getBoundingClientRect();ctx.globalCompositeOperation="destination-out";ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=Math.max(46,Math.min(76,r.width*.19));ctx.beginPath();ctx.arc(e.clientX-r.left,e.clientY-r.top,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(e.clientX-r.left,e.clientY-r.top);}} onPointerMove={(e)=>{if(e.buttons!==1)return;const c=e.currentTarget,ctx=c.getContext("2d");if(!ctx)return;const r=c.getBoundingClientRect();ctx.globalCompositeOperation="destination-out";ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=Math.max(46,Math.min(76,r.width*.19));ctx.lineTo(e.clientX-r.left,e.clientY-r.top);ctx.stroke();ctx.beginPath();ctx.moveTo(e.clientX-r.left,e.clientY-r.top);}} onPointerUp={(e)=>{const ctx=e.currentTarget.getContext("2d");if(ctx)ctx.beginPath();}} onPointerCancel={(e)=>{const ctx=e.currentTarget.getContext("2d");if(ctx)ctx.beginPath();}}/>
      <span className="w4-ref-steve-touch-prompt">RUB YOUR FINGER TO REVEAL THE SURPRISE</span>
      <span className="w4-ref-steve-image-caption">A HERO, IN HER OWN WAY <i> / </i> TEJASWINNI</span>
     </div>
     <button className={"w4-ref-steve-seal"+(shieldTapped?" is-lit":"")} type="button" aria-label="Tap the little star" aria-pressed={shieldTapped} onClick={()=>setShieldTapped(v=>!v)}><span>THE</span><b>★</b><span>{shieldTapped?"A DETAIL REMEMBERED":"FIRST AVENGER"}</span></button>
     <div className="w4-ref-steve-sidecode">WORLD 04 <i>—</i> A TRIBUTE IN BLUE & GOLD</div>
     <AnimatePresence>{shieldTapped&&<motion.div className="w4-ref-steve-discovery" initial={reduced?false:{opacity:0,y:14,filter:"blur(5px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:8}} transition={{duration:.45}}><span>✦ &nbsp; A DETAIL I REMEMBERED</span><p>You like Captain America. I remembered — and made sure he had a place here.</p></motion.div>}</AnimatePresence>
    </div>
   </div>
   <div className="w4-ref-steve-footer"><span>FOR THE LITTLE THINGS YOU LIKE</span><i/><span>THOUGHTFULLY PLACED, NEVER ASSUMED</span></div><p className="w4-ref-steve-afterword">A LITTLE THING I REMEMBERED ABOUT YOU <span>✦</span> A LITTLE PLACE FOR IT IN YOUR WORLD</p>
  </section>
  <section className="w4-ref-qualities" id="qualities"><div className="w4-ref-section-label"><span>02</span> / WHAT I ADMIRE ABOUT YOU</div><div className="w4-ref-heading"><p className="w4-ref-overline">JUST A FEW THINGS I HOPE YOU REMEMBER</p><h2>Strength has<br/>more than <em>one shape.</em></h2><p>These are not standards I expect you to meet, and certainly not a checklist for how anyone should be. They are qualities I personally admire and wanted to celebrate in you — while leaving you free to be every version of yourself.</p></div><div className="w4-ref-quality-experience"><div className="w4-ref-quality-rail"><div className="w4-ref-quality-tabs" role="tablist" aria-label="Qualities I admire">{qualities.map((q,i)=><button key={q.name} role="tab" aria-selected={quality===i} aria-controls="w4-quality-panel" onClick={()=>setQuality(i)}><span className="w4-ref-quality-index">0{i+1}</span><span className="w4-ref-quality-tab-copy"><b>{q.name}</b><small>{["A mind of your own","Thought before judgement","Quiet, steady courage","Care with boundaries","Knowing your worth"][i]}</small></span><i aria-hidden="true">↗</i></button>)}</div><div className="w4-ref-quality-rail-foot"><span>SELECT A QUALITY</span><span>0{quality+1} — 05</span></div></div><AnimatePresence mode="wait"><motion.article key={quality} id="w4-quality-panel" role="tabpanel" className="w4-ref-quality-detail" initial={reduced?false:{opacity:0,y:24,filter:"blur(8px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:-14,filter:"blur(5px)"}} transition={{duration:.55,ease:[.22,.7,.2,1]}}><div className="w4-ref-quality-detail-top"><span>THE THINGS THAT MAKE YOU, YOU</span><span>WORLD 04&nbsp; / &nbsp;02</span></div><div className="w4-ref-quality-watermark" aria-hidden="true">0{quality+1}</div><div className="w4-ref-quality-sigil" aria-hidden="true"><i/><i/><i/><b>✦</b></div><p className="w4-ref-overline">{qualities[quality].name.toUpperCase()} — A QUALITY WORTH CELEBRATING</p><h3>{qualities[quality].line}</h3><div className="w4-ref-quality-divider"><span/><i>✧</i><span/></div><p>{qualities[quality].body}</p><div className="w4-ref-quality-detail-foot"><span>THE STRENGTH I SEE IN YOU</span><span>0{quality+1} / 05</span></div></motion.article></AnimatePresence></div></section>
  <section className="w4-ref-littlenotes" id="little-notes"><p className="w4-ref-overline">SOME THINGS ARE BETTER SAID WITH CARE</p><h2>I hope you<br/>keep these <em>little reminders.</em></h2><p className="w4-ref-notes-intro">These are little thoughts I did not want to leave as passing compliments. Read them whenever you feel like it. Keep the ones that mean something, ignore the ones that do not, and always make your own meaning.</p><div className="w4-ref-notes-rule">LITTLE WORDS, PUT TOGETHER FOR YOU<br/>NO EXPECTATIONS — JUST KINDNESS</div><div className="w4-ref-notes-head"><span>A FEW THINGS I HOPE YOU REMEMBER</span><span>0{note+1} / 06 GATHERED</span></div><div className="w4-ref-notes-list">{notes.map((n,i)=><button key={i} className={note===i?"active":""} onClick={()=>setNote(i)}><span className="w4-ref-note-no">0{i+1}</span><span className="w4-ref-note-content"><small>A THOUGHT FOR YOU</small><b>{n[0]}</b>{note===i&&<motion.p initial={reduced?false:{opacity:0}} animate={{opacity:1}}>{n[1]}</motion.p>}</span><ArrowDown size={16}/></button>)}</div></section>
  <section className="w4-ref-constellation" id="constellation"><div className="w4-ref-section-label"><span>03</span> / FIVE LITTLE THINGS WORTH CELEBRATING</div><div className="w4-ref-constellation-heading"><p className="w4-ref-overline">A LITTLE SKY OF YOUR OWN</p><h2>A constellation<br/><em>all your own.</em></h2><p>Think of these stars as five small reminders. Pick one, take a moment, and see what it has to say.</p></div><div className="w4-ref-sky"><div className="w4-ref-orbit orbit-one"/><div className="w4-ref-orbit orbit-two"/>{stars.map((s,i)=><button key={s[0]} className={"w4-ref-star star-"+(i+1)+(star===i?" chosen":"")} onClick={()=>setStar(i)}><i/><span>{s[0]}</span></button>)}<div className="w4-ref-sky-center">YOUR OWN<br/>LITTLE SKY</div></div><div className="w4-ref-star-detail" aria-live="polite">{star<0?<><small>PICK A LITTLE LIGHT</small><p>Choose whichever star catches your eye. There&apos;s a little thought waiting there.</p></>:<><small>{stars[star][0]}</small><h3>{stars[star][1]}</h3><p>{stars[star][2]}</p></>}</div></section>
  <section className="w4-ref-quiet" id="quiet"><div className="w4-ref-section-label"><span>04</span> / A LITTLE REMINDER FOR THE HARDER DAYS</div><div className="w4-ref-quiet-heading"><p className="w4-ref-overline">YOU CAN TAKE A BREATH HERE</p><h2>Even strong hearts<br/><em>need a little rest.</em></h2><p>If today feels a little too much, you do not have to rush through it. Pause, breathe, and take the time you need. You are allowed to look after yourself, too.</p></div><div className="w4-ref-reminders">{reminders.map((r,i)=><button key={r[0]} className={reminder===i?"active":""} onClick={()=>setReminder(i)}><span>0{i+1}</span><b>{r[0]}</b><ArrowRight size={16}/></button>)}</div><AnimatePresence mode="wait"><motion.article key={reminder} className="w4-ref-reminder-detail" initial={reduced?false:{opacity:0,x:16}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-12}}><small>A MOMENT JUST FOR YOU</small><h3>{reminders[reminder][1]}</h3><p>{reminders[reminder][2]}</p></motion.article></AnimatePresence><p className="w4-ref-quiet-foot">NO RUSH. NO PRESSURE. TAKE CARE OF YOU.</p></section>
  <section className="w4-agreed-05" id="portrait">
   <div className="w4-agreed-wrap">
    <div className="w4-agreed-kicker"><span>05</span><i/> THE DETAILS I REMEMBER</div>
    <div className="w4-agreed-05-head"><p>A FEW LITTLE THINGS THAT STAYED WITH ME</p><h2>A little world<br/><em>made of your details.</em></h2><span>Not a complete picture of you. Just a handful of things you have shared, and that felt worth remembering.</span></div>
    <div className="w4-agreed-detail-grid">
     <article className="w4-agreed-detail w4-detail-travel"><small>01 / THE LOVE OF EXPLORING</small><div className="w4-detail-art"><span>↗</span><b>GO<br/>WHERE<br/>LIFE LEADS</b></div><h3>New places.<br/><em>New little stories.</em></h3><p>You love travelling, discovering places and collecting moments along the way.</p></article>
     <article className="w4-agreed-detail w4-detail-mountains"><small>02 / THE MOUNTAINS</small><div className="w4-detail-art"><span className="w4-mountain-sun"/><span className="w4-mountain-peak one"/><span className="w4-mountain-peak two"/><b>UTTARAKHAND</b></div><h3>Mountain air<br/><em>and open skies.</em></h3><p>The quiet beauty of nature, the mountains and the places that make you want to pause and look around.</p></article>
     <article className="w4-agreed-detail w4-detail-music"><small>03 / ALWAYS A SONG</small><div className="w4-detail-art"><div className="w4-vinyl"><i>♫</i></div><b>PLAY<br/>YOUR<br/>FAVOURITE</b></div><h3>Some feelings<br/><em>sound like music.</em></h3><p>A song for the journey, a melody to return to, and music that makes an ordinary moment feel different.</p></article>
     <article className="w4-agreed-detail w4-detail-hero"><small>04 / A FAMILIAR HERO</small><div className="w4-detail-art"><div className="w4-shield"><i>★</i></div><b>CAPTAIN<br/>AMERICA</b></div><h3>Steve Rogers<br/><em>gets a place here.</em></h3><p>A little nod to Captain America — because I remembered he is one of your favourites.</p></article>
    </div>
    <div className="w4-agreed-memory"><div><small>05 / A MEMORY FROM THE JOURNEY</small><h3>Some journeys<br/><em>stay with you.</em></h3></div><p>Those summer and winter train trips from Jaipur to your village in Uttar Pradesh. You and your sister claiming the upper berth. Papa bringing chai and patties at Agra. The long waits at Etawah. And Amma waiting at home.</p><span>THE LITTLE DETAILS THAT MAKE A MEMORY FEEL LIKE HOME ♡</span></div>
    <p className="w4-agreed-foot">NOT A DEFINITION OF YOU. JUST DETAILS I DIDN&apos;T WANT TO FORGET.</p>
   </div>
  </section>
  <section className="w4-agreed-06" id="keep">
   <div className="w4-agreed-wrap">
    <div className="w4-agreed-kicker"><span>06</span><i/> WHAT YOU STAND FOR</div>
    <div className="w4-agreed-06-head"><p>SOME THINGS ARE WORTH STANDING UP FOR</p><h2>Your voice.<br/><em>Your choices.</em><br/>Your dignity.</h2><span>A few values you have spoken about — not a speech on your behalf, just a reminder that they matter.</span></div>
    <div className="w4-value-list">
     <div><span>01</span><section><small>SAFETY</small><h3>Freedom should feel safe.</h3><p>You deserve to move through the world without fear being treated as the price of being independent.</p></section><b>✳</b></div>
     <div><span>02</span><section><small>DIGNITY</small><h3>Respect is not conditional.</h3><p>Your worth is never decided by your clothes, choices, opinions or how comfortable they make someone else.</p></section><b>✧</b></div>
     <div><span>03</span><section><small>EQUALITY</small><h3>Every voice deserves room.</h3><p>Women should be heard, taken seriously and treated as equals — without having to keep asking for it.</p></section><b>✳</b></div>
     <div><span>04</span><section><small>FREEDOM</small><h3>Your life. Your direction.</h3><p>You get to make your own decisions, change your mind, set boundaries and choose the path that feels right.</p></section><b>✧</b></div>
    </div>
    <div className="w4-value-last">NO ONE SHOULD HAVE TO BECOME SMALLER TO BE RESPECTED.</div>
   </div>
  </section>
  <section className="w4-agreed-07" id="finale">
   <div className="w4-agreed-night-glow"/><div className="w4-agreed-stars" aria-hidden="true">{Array.from({length:22},(_,i)=><i key={i} style={{"--twinkle":i} as React.CSSProperties}/>)}</div>
   <div className="w4-agreed-wrap">
    <div className="w4-agreed-kicker"><span>07</span><i/> EVEN THE STRONG DESERVE SOFT DAYS</div>
    <div className="w4-soft-letter">
     <p className="w4-soft-eyebrow">A QUIET LITTLE REMINDER</p>
     <h2>You don&apos;t have<br/>to be <em>strong every day.</em></h2>
     <p>There can be days when you feel tired, when things do not go as planned, or when you simply do not feel like explaining how you feel. You do not have to turn every difficult moment into a lesson or pretend that everything is fine.</p>
     <p>I hope life gives you people who listen without rushing to fix everything, patience when you need it, and the freedom to take a step back whenever you need some quiet. You deserve kindness on the days when you feel unstoppable, and just as much on the days when you do not.</p>
     <p>Keep your voice, your independence, your curiosity and the things that make you who you are. But leave room for softness, too. Rest is not giving up. Asking for understanding is not weakness. And you never have to earn the right to be cared for.</p>
     <div className="w4-soft-signoff"><span>FOR ALL THE VERSIONS OF YOU</span><b>With warmth, always. <i>♡</i></b></div>
     <button onClick={()=>{setCopied(false);setPersonalNote(true)}}>OPEN THE LITTLE LETTER <span>↗</span></button>
    </div>
    <footer className="w4-agreed-footer"><span>WORLD 04 · THE STRENGTH I SEE IN YOU</span><a href="#top">BACK TO THE BEGINNING ↑</a></footer>
   </div>
   <AnimatePresence>{personalNote&&<motion.div className="w4-ref-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setPersonalNote(false)}><motion.article initial={{opacity:0,y:24,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:16}} onClick={e=>e.stopPropagation()}><button className="w4-ref-modal-close" onClick={()=>setPersonalNote(false)} aria-label="Close"><X/></button><small>JUST FOR YOU · TEJASWINNI</small><h3>A little note for you.</h3><p>I hope life gives you beautiful places to discover, music for the long journeys, and people who make you feel heard and understood.</p><p>Keep choosing your own path. Keep the values that matter to you. And on the days when you feel tired, remember that you do not have to be strong every second. You deserve patience, gentleness and room to rest, too.</p><em>For every version of you. ♡</em><button className="w4-ref-copy" onClick={()=>{navigator.clipboard.writeText("I hope life gives you beautiful places to discover, music for the long journeys, and people who make you feel heard and understood. Keep choosing your own path. Keep the values that matter to you. And on the days when you feel tired, remember that you do not have to be strong every second. You deserve patience, gentleness and room to rest, too. ♡");setCopied(true)}}>{copied?<><Check size={15}/> COPIED</>:"COPY THIS NOTE"}</button></motion.article></motion.div>}</AnimatePresence>
  </section>
 </main>;
}