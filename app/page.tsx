"use client";
import { useEffect, useRef, useState } from "react";
import "./world-four-hero.css";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Heart, X } from "lucide-react";

const qualities = [
 {name:"Conviction",line:"There is courage in knowing what matters to you — and standing by it.",body:"You think for yourself, hold on to your principles, and care about fairness. The way you make room for the voices of women says something meaningful about the values you carry. That deserves respect, not applause."},
 {name:"Maturity",line:"Wisdom is knowing when to listen — and when your voice matters.",body:"Maturity is not having every answer. It is being willing to understand another perspective, think before reacting, and still remain true to your own."},
 {name:"Resilience",line:"Quiet beginnings are still beginnings.",body:"Resilience is not pretending that nothing hurts. It is giving yourself time, finding your footing, and choosing to move forward when you are ready."},
 {name:"Emotional Honesty",line:"You can feel deeply and still be strong.",body:"You never have to disguise a difficult day as a perfect one. Let yourself feel, be honest with yourself, and remember that softness is not the opposite of strength."},
 {name:"Self-Worth",line:"Your worth was never something you had to prove.",body:"You are not measured by how much you give, how certain you seem, or how well you handle every hard moment. You deserve kindness and respect simply because you are you."}
];
const notes = [
 ["I admire the way you think for yourself.","You do not need to agree with everyone to belong. Keep asking questions, forming your own thoughts, and trusting the perspective that is uniquely yours."],
 ["You make room for what is fair.","It takes character to care about fairness, stand beside other women, and believe that respect should never be optional. Your voice matters — and it should always remain your own."],
 ["Your perspective has a quiet kind of depth.","You seem willing to pause, consider more than one side, and understand before deciding. That kind of thoughtfulness is easy to overlook, but it deserves to be appreciated."],
 ["You are allowed to keep becoming.","You do not need a finished plan for your life. Change your mind, learn, make mistakes, begin again. Becoming yourself is a journey, not a deadline."],
 ["You do not owe the world strength every day.","Some days are simply heavier. You can pause, feel tired, ask for space, and let yourself be cared for. Rest does not take away your strength."],
 ["Keep the things that make you unmistakably you.","Keep your curiosity, your opinions, your kindness, and your boundaries. Let yourself grow without feeling that you have to become anyone other than yourself."]
];
const stars = [
 ["HER PERSPECTIVE","A mind that thinks for itself.","You can stay curious, consider different perspectives, and still arrive at a view that is yours."],
 ["HER VOICE","A voice that stays her own.","Your thoughts and values deserve space. Never feel you have to make your voice smaller to make others comfortable."],
 ["HER HEART","A heart with room to feel.","Sensitivity is not a flaw. The ability to care deeply can be one of the strongest things about a person."],
 ["HER RESOLVE","Strength in your own rhythm.","You do not need to have every step figured out to keep moving in a direction that feels right."],
 ["HER OWN PATH","A path that belongs to you.","There is no race and no universal timeline. Let your life take a shape that feels honest to who you are."]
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
 const finalText="I made this little world because there are things about you I genuinely admire: your independent mind, your values, your maturity, and the way you can feel deeply while still being true to yourself. I hope you never feel you have to be strong every second. You deserve patience on difficult days, room to grow, and people who respect every side of you. You do not need a shield to be someone worth admiring. Keep being you. — Made with genuine admiration";
 const copy=async()=>{try{await navigator.clipboard.writeText(finalText);setCopied(true)}catch{setCopied(false)}};
 return <main className="w4-ref" id="top">
  <section className="w4-ref-hero"><Image className="w4-ref-hero-art" src="/Moonlit%20Captain%20America%20Garden.png" alt="" fill priority unoptimized sizes="100vw"/><HeroAtmosphere/><div className="w4-ref-hero-shade"/><div className="w4-ref-hero-content">
   <div className="w4-ref-world"><span>04</span><div>WORLD 04<small>THE STRENGTH I SEE IN YOU</small></div></div>
   <p className="w4-ref-kicker">✦ A LETTER IN THE FORM OF A WORLD ✦ FOR TEJASWINNI</p><p className="w4-ref-eyebrow">INSPIRED BY A HERO YOU ADMIRE</p>
   <h1>THE STRENGTH<br/><em>I SEE IN YOU.</em></h1><p className="w4-ref-lead">I could have sent you another compliment. Instead, I wanted to make a little world that reflects what I admire: your thoughtful mind, your convictions, and the many sides of you that no single word could describe.</p>
   <a className="w4-ref-enter" href="#steve">ENTER THIS LITTLE UNIVERSE <span><ArrowDown size={17}/></span></a><div className="w4-ref-hero-foot"><span>AN ORIGINAL WORLD</span><span>MADE WITH ADMIRATION</span></div>
  </div></section>
  <section className="w4-ref-steve" id="steve"><div className="w4-ref-section-label"><span>01</span> / STEVE ROGERS — THE PERSON BEHIND THE SYMBOL</div><div className="w4-ref-steve-copy"><p className="w4-ref-overline">A THOUGHT ABOUT THE MAN BEHIND THE SHIELD</p><h2>It was never<br/>just about the <em>shield.</em></h2><p>What makes Steve Rogers memorable is not simply what he can do. It is who he chooses to be: someone guided by conviction, courage, and a sense of what is right.</p><p>That is the part of Captain America I wanted to bring into this world — not the battles or the superpowers, but the belief that character matters. From that idea, this world becomes its own little tribute to the qualities I admire in you.</p><blockquote>A symbol may inspire us. Character is what gives it meaning.</blockquote></div><div className="w4-ref-steve-art"><Image src="https://cdn.marvel.com/content/1x/003cap_ons_mas_mob_02.jpg" alt="Steve Rogers as Captain America" fill unoptimized sizes="(max-width:700px) 100vw,42vw"/><span>STEVE ROGERS · THE FIRST AVENGER</span></div></section>
  <section className="w4-ref-qualities" id="qualities"><div className="w4-ref-section-label"><span>02</span> / THE THINGS I ADMIRE</div><div className="w4-ref-heading"><p className="w4-ref-overline">NOT A LIST OF EXPECTATIONS</p><h2>Strength has<br/>more than <em>one shape.</em></h2><p>These are not expectations to live up to. They are simply qualities I notice and admire — and a reminder that you never have to prove them every day.</p></div><div className="w4-ref-quality-layout"><div className="w4-ref-quality-tabs" role="tablist" aria-label="Qualities I admire">{qualities.map((q,i)=><button key={q.name} role="tab" aria-selected={quality===i} onClick={()=>setQuality(i)}><span>0{i+1}</span>{q.name}<ArrowRight size={15}/></button>)}</div><AnimatePresence mode="wait"><motion.article key={quality} role="tabpanel" className="w4-ref-quality-detail" initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}><p className="w4-ref-overline">{qualities[quality].name.toUpperCase()} — A QUALITY WORTH CELEBRATING</p><span className="w4-ref-detail-number">0{quality+1} / 05</span><h3>{qualities[quality].line}</h3><p>{qualities[quality].body}</p><small>THE STRENGTH I SEE IN YOU · EXPLORE AT YOUR OWN PACE</small></motion.article></AnimatePresence></div></section>
  <section className="w4-ref-littlenotes" id="little-notes"><p className="w4-ref-overline">A NOTE I WANTED TO WRITE PROPERLY</p><h2>I hope you<br/>remember <em>these little things.</em></h2><p className="w4-ref-notes-intro">I kept thinking about the same things: your independent mind, the values you stand by, and the way you look at the world. These notes are here to say something genuine — including this: you can be soft and strong, certain and still learning, all at once.</p><div className="w4-ref-notes-rule">A SMALL COLLECTION OF THOUGHTS<br/>WRITTEN WITH YOU IN MIND</div><div className="w4-ref-notes-head"><span>THINGS I WANTED YOU TO KNOW</span><span>0{note+1} / 06 GATHERED</span></div><div className="w4-ref-notes-list">{notes.map((n,i)=><button key={i} className={note===i?"active":""} onClick={()=>setNote(i)}><span className="w4-ref-note-no">0{i+1}</span><span className="w4-ref-note-content"><small>A THOUGHT I HAD</small><b>{n[0]}</b>{note===i&&<motion.p initial={reduced?false:{opacity:0}} animate={{opacity:1}}>{n[1]}</motion.p>}</span><ArrowDown size={16}/></button>)}</div></section>
  <section className="w4-ref-constellation" id="constellation"><div className="w4-ref-section-label"><span>03</span> / A MAP OF THE THINGS THAT MATTER</div><div className="w4-ref-constellation-heading"><p className="w4-ref-overline">FIVE POINTS. FIVE LITTLE REMINDERS.</p><h2>A constellation<br/><em>all her own.</em></h2><p>Each star holds a small reminder of something worth celebrating. Choose one and let it tell you a little more.</p></div><div className="w4-ref-sky"><div className="w4-ref-orbit orbit-one"/><div className="w4-ref-orbit orbit-two"/>{stars.map((s,i)=><button key={s[0]} className={"w4-ref-star star-"+(i+1)+(star===i?" chosen":"")} onClick={()=>setStar(i)}><i/><span>{s[0]}</span></button>)}<div className="w4-ref-sky-center">THE SKY<br/>IS WAITING</div></div><div className="w4-ref-star-detail" aria-live="polite">{star<0?<><small>CHOOSE A STAR</small><p>Choose a star to discover the thought waiting beneath it.</p></>:<><small>{stars[star][0]}</small><h3>{stars[star][1]}</h3><p>{stars[star][2]}</p></>}</div></section>
  <section className="w4-ref-quiet" id="quiet"><div className="w4-ref-section-label"><span>04</span> / FOR THE DAYS THAT FEEL DIFFERENT</div><div className="w4-ref-quiet-heading"><p className="w4-ref-overline">NO ONE HAS TO BE STRONG EVERY MOMENT</p><h2>Even the strongest<br/><em>hearts need quiet.</em></h2><p>A heavy day does not make you any less capable. You can feel what you feel, take the time you need, and still be every bit as strong.</p></div><div className="w4-ref-reminders">{reminders.map((r,i)=><button key={r[0]} className={reminder===i?"active":""} onClick={()=>setReminder(i)}><span>0{i+1}</span><b>{r[0]}</b><ArrowRight size={16}/></button>)}</div><AnimatePresence mode="wait"><motion.article key={reminder} className="w4-ref-reminder-detail" initial={reduced?false:{opacity:0,x:16}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-12}}><small>A LITTLE SPACE TO BREATHE</small><h3>{reminders[reminder][1]}</h3><p>{reminders[reminder][2]}</p></motion.article></AnimatePresence><p className="w4-ref-quiet-foot">FEEL WHAT YOU FEEL. TAKE THE TIME YOU NEED. YOU ARE STILL YOU.</p></section>
  <section className="w4-ref-portrait" id="portrait"><p className="w4-ref-overline">A PORTRAIT IN THE QUALITIES I ADMIRE</p><h2>Not perfection.<br/><em>Just the real you.</em></h2><p className="w4-ref-portrait-intro">Real admiration leaves room for the whole person — not an imagined version who is always smiling, certain, or strong.</p><div className="w4-ref-portrait-grid"><article><div className="w4-ref-portrait-image image-one"/><small>HER VOICE</small><h3>A thoughtful<br/><em>mind.</em></h3><p>Your perspective is yours. Keep giving it the space and confidence it deserves.</p></article><article><div className="w4-ref-portrait-image image-two"/><small>HER PERSPECTIVE</small><h3>Every feeling<br/><em>belongs.</em></h3><p>You can think clearly, stand firmly, and still let yourself feel everything.</p></article><article><div className="w4-ref-portrait-image image-three"/><small>HER HUMANITY</small><h3>Room to<br/><em>become.</em></h3><p>You are allowed to keep becoming. There is no need to be a hero every day.</p></article></div><p className="w4-ref-portrait-end">HER VOICE · HER CHOICES · HER WORLD</p></section>
  <section className="w4-ref-keep" id="keep"><p className="w4-ref-overline">A FEW THOUGHTS TO CARRY WITH YOU</p><h2>Keep these <em>close.</em></h2><p>It takes character to care about fairness, stand beside other women, and believe that respect should never be optional. Your voice matters — and it should always remain your own.</p><ol><li><span>01</span>Stand by what you believe.</li><li><span>02</span>Make space for voices that deserve to be heard.</li><li><span>03</span>Do not make your values smaller.</li></ol><div className="w4-ref-keep-last"><span>✦</span><b>Trust your compass.</b><b>Keep becoming.</b></div></section>
  <section className="w4-ref-finale" id="finale"><div className="w4-ref-final-orbit"/><div className="w4-ref-section-label"><span>07</span> / THE FINAL TRANSMISSION</div><div className="w4-ref-final-content"><span className="w4-ref-final-mark">04</span><h2>The strength I<br/><em>see in you.</em></h2><p>Not because you are strong every moment, or because you never doubt yourself. I admire the person you are: your mind, your convictions, your maturity, your courage, and your heart.</p><p>You deserve appreciation on the bright days, the difficult ones, and every ordinary day in between.</p><button onClick={()=>{setCopied(false);setPersonalNote(true)}}>OPEN A PERSONAL NOTE <span><Heart size={16}/></span></button></div><footer><span>WORLD 04 · THE STRENGTH I SEE IN YOU</span><span>MADE WITH RESPECT & ADMIRATION</span><a href="#top">BACK TO THE BEGINNING ↑</a></footer><AnimatePresence>{personalNote&&<motion.div className="w4-ref-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setPersonalNote(false)}><motion.article initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} exit={{opacity:0,y:16}} onClick={e=>e.stopPropagation()}><button className="w4-ref-modal-close" onClick={()=>setPersonalNote(false)} aria-label="Close"><X/></button><small>A PERSONAL NOTE · FOR TEJASWINNI</small><h3>For Tejaswinni.</h3><p>I made this little world because there are things about you that I genuinely admire and respect. Your maturity, the way you stand for what matters to you, your strength, and the fact that you can feel deeply and still keep being yourself.</p><p>I hope you never feel that you have to be strong every second. You deserve patience on the difficult days, room to grow, and people who respect every side of you.</p><p>You do not need a shield to be someone worth admiring.</p><p>Keep being you.</p><em>— A little world made with admiration</em><button className="w4-ref-copy" onClick={copy}>{copied?<><Check size={15}/> COPIED</>:"COPY THIS NOTE"}</button></motion.article></motion.div>}</AnimatePresence></section>
 </main>;
}