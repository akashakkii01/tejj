"use client";
import { useEffect, useRef, useState } from "react";
import "./world-four-hero.css";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Heart, X } from "lucide-react";

const qualities = [
 {name:"Conviction",line:"There is courage in standing for what matters.",body:"Having your own thoughts, your own principles, and the willingness to stand by them is a strength of its own. The way you care about fairness and the voices of women deserves to be celebrated — not because it needs applause, but because it matters."},
 {name:"Maturity",line:"A thoughtful mind knows when to listen and when to speak.",body:"Maturity is not about having every answer. It is about seeing more than one side, thinking before reacting, and making room for understanding without losing your own point of view."},
 {name:"Resilience",line:"You can begin again without making a noise about it.",body:"Resilience is not pretending that everything is easy. It is allowing yourself to feel, finding your footing again, and moving forward in your own time."},
 {name:"Emotional Honesty",line:"Every feeling deserves a little room.",body:"You do not have to hide every difficult feeling or turn every day into a performance of strength. Being honest with yourself is one way of taking care of the person you are."},
 {name:"Self-Worth",line:"You never have to earn the right to matter.",body:"Your worth is not measured by how much you do for others, how certain you feel, or how perfectly you handle a difficult day. You deserve respect and kindness simply because you are you."}
];
const notes = [
 ["I notice that you have your own point of view.","You do not seem interested in borrowing opinions just to fit in. I respect that. Keep asking questions, keep thinking for yourself, and keep trusting the perspective you have worked out on your own."],
 ["You care about what is fair.","There is something admirable about caring enough to stand for fairness, to support other women, and to believe that respect should never be optional. Having a voice matters. So does knowing that your voice belongs to you."],
 ["Your maturity stands out.","It shows in the way you look at things with thought and perspective. You can understand a situation without needing to make everything about yourself. That kind of maturity deserves to be noticed."],
 ["You are allowed to be a work in progress.","You do not have to have every part of life figured out. You can change your mind, learn something new, make mistakes, and grow into the person you want to become."],
 ["You do not have to be strong on command.","Some days will ask more of you than others. You are allowed to pause, feel tired, ask for space, and let someone else be strong for a while."],
 ["Please do not lose what makes you you.","Keep your curiosity, your opinions, your kindness, your boundaries, and the little things that make your world yours. Growing does not mean becoming someone else."]
];
const stars = [
 ["HER PERSPECTIVE","A mind of her own.","The way you form your own opinions and see things from more than one side is worth celebrating."],
 ["HER VOICE","A voice that belongs to her.","Your thoughts, your values, and the things you choose to stand for deserve room."],
 ["HER HEART","A heart that feels deeply.","Feeling deeply is not something to apologise for. Care and sensitivity can be strengths."],
 ["HER RESOLVE","Quiet determination.","You can keep going in your own way, even when the path is not perfectly clear."],
 ["HER OWN PATH","A story that is yours.","There is no single timeline you need to follow. Your life gets to take the shape that feels true to you."]
];
const reminders = [
 ["WHEN THE DAY FEELS HEAVY","You are allowed to put things down.","You do not have to solve everything today. Take a breath, do one small thing at a time, and give yourself permission to rest. A difficult day is not a definition of you."],
 ["WHEN YOU QUESTION YOURSELF","Remember what is already in you.","You have made it through days you once thought would be difficult. Give yourself credit for the things you have learned and the person you are becoming."],
 ["WHEN THE WORLD GETS LOUD","Trust your own compass.","Listen, learn, and stay open — but do not lose your own voice in the process. Your values, boundaries, hopes, and choices deserve room."]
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
 const [quality,setQuality]=useState(0),[note,setNote]=useState(0),[star,setStar]=useState(-1),[reminder,setReminder]=useState(0),[personalNote,setPersonalNote]=useState(false),[copied,setCopied]=useState(false);
 const reduced=useReducedMotion();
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
 const finalText="I made this little world because there are things about you that I genuinely admire and respect. Your maturity, the way you stand for what matters to you, your strength, and the fact that you can feel deeply and still keep being yourself. I hope you never feel that you have to be strong every second. You deserve patience on the difficult days, room to grow, and people who respect every side of you. You do not need a shield to be someone worth admiring. Keep being you. — A little world made with admiration";
 const copy=async()=>{try{await navigator.clipboard.writeText(finalText);setCopied(true)}catch{setCopied(false)}};
 return <main className="w4-ref" id="top">
  <section className="w4-ref-hero"><Image className="w4-ref-hero-art" src="/Moonlit%20Captain%20America%20Garden.png" alt="" fill priority unoptimized sizes="100vw"/><HeroAtmosphere/><div className="w4-ref-hero-shade"/><div className="w4-ref-hero-content">
   <div className="w4-ref-world"><span>04</span><div>WORLD 04<small>THE STRENGTH I SEE IN YOU</small></div></div>
   <p className="w4-ref-kicker">✦ A LETTER IN THE FORM OF A WORLD ✦ FOR TEJASWINNI</p><p className="w4-ref-eyebrow">INSPIRED BY A HERO YOU ADMIRE</p>
   <h1>THE STRENGTH<br/><em>I SEE IN YOU.</em></h1><p className="w4-ref-lead">I didn’t want to send you another ordinary compliment. I wanted to build a place that feels like you deserve to be seen: thoughtful, strong in your own way, and never reduced to just one thing.</p>
   <a className="w4-ref-enter" href="#steve">ENTER THIS LITTLE UNIVERSE <span><ArrowDown size={17}/></span></a><div className="w4-ref-hero-foot"><span>AN ORIGINAL WORLD</span><span>MADE WITH ADMIRATION</span></div>
  </div></section>
  <section className="w4-ref-steve" id="steve"><div className="w4-ref-section-label"><span>01</span> / STEVE ROGERS — THE PERSON BEHIND THE SYMBOL</div><div className="w4-ref-steve-copy"><p className="w4-ref-overline">A THOUGHT ABOUT THE MAN BEHIND THE SHIELD</p><h2>It was never<br/>just about the <em>shield.</em></h2><p>What makes Steve Rogers memorable is not only what he can do. It is the person he chooses to be — his convictions, his courage, and the way he stands by what he believes is right.</p><p>That is the part of Captain America I wanted to borrow for this world. Not the battles, not the costume, not the superpowers. The idea that character matters. And from here, this becomes something of its own: a small tribute to the qualities I admire in you.</p><blockquote>A symbol can inspire us. The person behind it gives it meaning.</blockquote></div><div className="w4-ref-steve-art"><Image src="https://cdn.marvel.com/content/1x/003cap_ons_mas_mob_02.jpg" alt="Steve Rogers as Captain America" fill unoptimized sizes="(max-width:700px) 100vw,42vw"/><span>STEVE ROGERS · THE FIRST AVENGER</span></div></section>
  <section className="w4-ref-qualities" id="qualities"><div className="w4-ref-section-label"><span>02</span> / THE THINGS I ADMIRE</div><div className="w4-ref-heading"><p className="w4-ref-overline">NOT A LIST OF EXPECTATIONS</p><h2>Strength has<br/>more than <em>one shape.</em></h2><p>Not a list of expectations. Just a few qualities worth celebrating — and a reminder that you never have to display all of them at once.</p></div><div className="w4-ref-quality-layout"><div className="w4-ref-quality-tabs" role="tablist" aria-label="Qualities I admire">{qualities.map((q,i)=><button key={q.name} role="tab" aria-selected={quality===i} onClick={()=>setQuality(i)}><span>0{i+1}</span>{q.name}<ArrowRight size={15}/></button>)}</div><AnimatePresence mode="wait"><motion.article key={quality} role="tabpanel" className="w4-ref-quality-detail" initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}><p className="w4-ref-overline">{qualities[quality].name.toUpperCase()} — A QUALITY WORTH CELEBRATING</p><span className="w4-ref-detail-number">0{quality+1} / 05</span><h3>{qualities[quality].line}</h3><p>{qualities[quality].body}</p><small>THE STRENGTH I SEE IN YOU · EXPLORE AT YOUR OWN PACE</small></motion.article></AnimatePresence></div></section>
  <section className="w4-ref-littlenotes" id="little-notes"><p className="w4-ref-overline">A NOTE I WANTED TO WRITE PROPERLY</p><h2>I hope you<br/>remember <em>these little things.</em></h2><p className="w4-ref-notes-intro">I kept coming back to the same things: the way you form your own opinions, the values you stand by, how thoughtfully you see things, and the fact that you are allowed to be soft as well as strong. I wanted each note to say something real, not just sound pretty.</p><div className="w4-ref-notes-rule">A SMALL COLLECTION OF THOUGHTS<br/>WRITTEN WITH YOU IN MIND</div><div className="w4-ref-notes-head"><span>THINGS I WANTED YOU TO KNOW</span><span>0{note+1} / 06 GATHERED</span></div><div className="w4-ref-notes-list">{notes.map((n,i)=><button key={i} className={note===i?"active":""} onClick={()=>setNote(i)}><span className="w4-ref-note-no">0{i+1}</span><span className="w4-ref-note-content"><small>A THOUGHT I HAD</small><b>{n[0]}</b>{note===i&&<motion.p initial={reduced?false:{opacity:0}} animate={{opacity:1}}>{n[1]}</motion.p>}</span><ArrowDown size={16}/></button>)}</div></section>
  <section className="w4-ref-constellation" id="constellation"><div className="w4-ref-section-label"><span>03</span> / A MAP OF THE THINGS THAT MATTER</div><div className="w4-ref-constellation-heading"><p className="w4-ref-overline">FIVE POINTS. FIVE LITTLE REMINDERS.</p><h2>A constellation<br/><em>all her own.</em></h2><p>Five points. Five little reminders. Explore each star to reveal a quality that deserves its own place in the sky.</p></div><div className="w4-ref-sky"><div className="w4-ref-orbit orbit-one"/><div className="w4-ref-orbit orbit-two"/>{stars.map((s,i)=><button key={s[0]} className={"w4-ref-star star-"+(i+1)+(star===i?" chosen":"")} onClick={()=>setStar(i)}><i/><span>{s[0]}</span></button>)}<div className="w4-ref-sky-center">THE SKY<br/>IS WAITING</div></div><div className="w4-ref-star-detail" aria-live="polite">{star<0?<><small>CHOOSE A STAR</small><p>Tap any point of light to reveal its meaning.</p></>:<><small>{stars[star][0]}</small><h3>{stars[star][1]}</h3><p>{stars[star][2]}</p></>}</div></section>
  <section className="w4-ref-quiet" id="quiet"><div className="w4-ref-section-label"><span>04</span> / FOR THE DAYS THAT FEEL DIFFERENT</div><div className="w4-ref-quiet-heading"><p className="w4-ref-overline">NO ONE HAS TO BE STRONG EVERY MOMENT</p><h2>Even the strongest<br/><em>hearts need quiet.</em></h2><p>There is no weakness in having a day when things feel heavier. You can feel everything, take your time and still be every bit as strong as you are.</p></div><div className="w4-ref-reminders">{reminders.map((r,i)=><button key={r[0]} className={reminder===i?"active":""} onClick={()=>setReminder(i)}><span>0{i+1}</span><b>{r[0]}</b><ArrowRight size={16}/></button>)}</div><AnimatePresence mode="wait"><motion.article key={reminder} className="w4-ref-reminder-detail" initial={reduced?false:{opacity:0,x:16}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-12}}><small>A LITTLE SPACE TO BREATHE</small><h3>{reminders[reminder][1]}</h3><p>{reminders[reminder][2]}</p></motion.article></AnimatePresence><p className="w4-ref-quiet-foot">FEEL WHAT YOU FEEL. TAKE THE TIME YOU NEED. YOU ARE STILL YOU.</p></section>
  <section className="w4-ref-portrait" id="portrait"><p className="w4-ref-overline">A PORTRAIT IN THE QUALITIES I ADMIRE</p><h2>Not perfection.<br/><em>Just the real you.</em></h2><p className="w4-ref-portrait-intro">Admiration feels most honest when it makes room for the whole person — not an imagined version who is always smiling, always certain, or always strong.</p><div className="w4-ref-portrait-grid"><article><div className="w4-ref-portrait-image image-one"/><small>HER VOICE</small><h3>A thoughtful<br/><em>mind.</em></h3><p>There is something admirable about having your own perspective and the courage to express it.</p></article><article><div className="w4-ref-portrait-image image-two"/><small>HER PERSPECTIVE</small><h3>Every feeling<br/><em>belongs.</em></h3><p>You can be thoughtful and strong without having to hide the things you feel.</p></article><article><div className="w4-ref-portrait-image image-three"/><small>HER HUMANITY</small><h3>Room to<br/><em>become.</em></h3><p>You are allowed to be a work in progress. There is no need to be a hero every day.</p></article></div><p className="w4-ref-portrait-end">HER VOICE · HER CHOICES · HER WORLD</p></section>
  <section className="w4-ref-keep" id="keep"><p className="w4-ref-overline">A FEW THOUGHTS TO CARRY WITH YOU</p><h2>Keep these <em>close.</em></h2><p>There is something admirable about caring enough to stand for fairness, to support other women, and to believe that respect should never be optional. Having a voice matters. So does knowing that your voice belongs to you.</p><ol><li><span>01</span>Speak with conviction.</li><li><span>02</span>Make room for every voice.</li><li><span>03</span>Never shrink your values.</li></ol><div className="w4-ref-keep-last"><span>✦</span><b>Trust your compass.</b><b>Keep becoming.</b></div></section>
  <section className="w4-ref-finale" id="finale"><div className="w4-ref-final-orbit"/><div className="w4-ref-section-label"><span>07</span> / THE FINAL TRANSMISSION</div><div className="w4-ref-final-content"><span className="w4-ref-final-mark">04</span><h2>The strength I<br/><em>see in you.</em></h2><p>Not because you have to be strong all the time. Not because you never feel uncertain. But because there is so much worth admiring in the person you are — your mind, your convictions, your maturity, your courage and your heart.</p><p>You deserve to be appreciated on the bright days, the difficult days, and all the ordinary days in between.</p><button onClick={()=>{setCopied(false);setPersonalNote(true)}}>OPEN A PERSONAL NOTE <span><Heart size={16}/></span></button></div><footer><span>WORLD 04 · THE STRENGTH I SEE IN YOU</span><span>MADE WITH RESPECT & ADMIRATION</span><a href="#top">BACK TO THE BEGINNING ↑</a></footer><AnimatePresence>{personalNote&&<motion.div className="w4-ref-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setPersonalNote(false)}><motion.article initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} exit={{opacity:0,y:16}} onClick={e=>e.stopPropagation()}><button className="w4-ref-modal-close" onClick={()=>setPersonalNote(false)} aria-label="Close"><X/></button><small>A PERSONAL NOTE · FOR TEJASWINNI</small><h3>For Tejaswinni.</h3><p>I made this little world because there are things about you that I genuinely admire and respect. Your maturity, the way you stand for what matters to you, your strength, and the fact that you can feel deeply and still keep being yourself.</p><p>I hope you never feel that you have to be strong every second. You deserve patience on the difficult days, room to grow, and people who respect every side of you.</p><p>You do not need a shield to be someone worth admiring.</p><p>Keep being you.</p><em>— A little world made with admiration</em><button className="w4-ref-copy" onClick={copy}>{copied?<><Check size={15}/> COPIED</>:"COPY THIS NOTE"}</button></motion.article></motion.div>}</AnimatePresence></section>
 </main>;
}