"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";
import {
  ArrowDown, ArrowLeft, ArrowRight, AudioLines, Atom, AudioWaveform, BadgeCheck,
  Compass, Eye, Fingerprint, Heart, LockKeyhole, Orbit, Play, Plus, Radio,
  Shield, Sparkles as SparkleIcon, Volume2, X, Zap
} from "lucide-react";

type Realm = { id: string; name: string; subtitle: string; tone: string; description: string; symbol: string };
type Relic = { name: string; domain: string; colour: string; description: string; mission: string };

const realms: Realm[] = [
  { id: "archives", name: "Hero Archives", subtitle: "Legends across realities", tone: "rose", description: "Every universe has its protectors. Step into the archives and meet the heroes whose stories echo across dimensions.", symbol: "✦" },
  { id: "relics", name: "The Cosmic Vault", subtitle: "Six forces. Infinite possibilities.", tone: "violet", description: "Six ancient relics hold the balance of existence. Discover their stories and awaken their energy.", symbol: "◇" },
  { id: "little", name: "The Little Things", subtitle: "A universe of tiny discoveries", tone: "peach", description: "Not every extraordinary thing needs to be cosmic. Some of the best discoveries are the quiet, unexpected ones.", symbol: "♡" },
];

const relics: Relic[] = [
  { name: "Space", domain: "The endless beyond", colour: "#76c8ff", description: "Distance is only a question waiting for a new answer.", mission: "Find the hidden constellation in the starfield." },
  { name: "Time", domain: "The river of moments", colour: "#e9c18c", description: "Every second carries the possibility of a different story.", mission: "Follow the ticking light through the temporal ring." },
  { name: "Reality", domain: "The shifting canvas", colour: "#e88ab4", description: "What seems fixed can become something beautiful.", mission: "Touch the shifting fragments and make a new pattern." },
  { name: "Power", domain: "The heart of the cosmos", colour: "#bc91ff", description: "True strength is measured by what it protects.", mission: "Bring the scattered energy sparks together." },
  { name: "Mind", domain: "The quiet infinity", colour: "#82e0d0", description: "Curiosity can open doors no key can reach.", mission: "Decode the symbols hidden in the observatory." },
  { name: "Soul", domain: "The light within", colour: "#ffad91", description: "A little kindness can travel farther than starlight.", mission: "Discover the final warm light in the garden." },
];

function OrbitalScene() {
  const [earthMap, earthNormal] = useTexture([
    "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
    "https://threejs.org/examples/textures/planets/earth_normal_2048.jpg",
  ]);
  earthMap.colorSpace = THREE.SRGBColorSpace;
  const planet = useRef<THREE.Mesh>(null);
  const cloudShell = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (planet.current) planet.current.rotation.y += delta * 0.035;
    if (cloudShell.current) cloudShell.current.rotation.y -= delta * 0.018;
    if (ring.current) ring.current.rotation.z -= delta * 0.025;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.3, 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, state.pointer.y * 0.2, 2, delta);
    state.camera.lookAt(0, 0, 0);
  });
  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[3, 3, 4]} intensity={22} color="#bca0ff" />
      <pointLight position={[-4, -2, -3]} intensity={12} color="#ff9acb" />
      <Float speed={0.42} rotationIntensity={0.025} floatIntensity={0.08}>
        <mesh ref={planet} position={[0, 0, 0]}>
          <sphereGeometry args={[1.48, 96, 96]} />
          <meshPhysicalMaterial map={earthMap} normalMap={earthNormal} normalScale={new THREE.Vector2(0.55, 0.55)} metalness={0.02} roughness={0.94} clearcoat={0.04} />
        </mesh>
        <mesh ref={cloudShell} scale={1.012}>
          <sphereGeometry args={[1.48, 96, 96]} />
          <meshPhysicalMaterial color="#e6d9ed" transparent opacity={0.12} roughness={1} side={THREE.BackSide} />
        </mesh>
      </Float>
      <mesh ref={ring} rotation={[1.18, 0.28, -0.18]} scale={[2.22, 2.22, 0.12]}>
        <torusGeometry args={[1, 0.018, 16, 220]} />
        <meshPhysicalMaterial color="#d8bfdc" metalness={0.62} roughness={0.42} transparent opacity={0.72} />
      </mesh>
      <Stars radius={90} depth={48} count={1800} factor={3} saturation={0.35} fade speed={0.45} />
      <Sparkles count={100} scale={7} size={2.2} speed={0.28} color="#d8c4ff" />
    </>
  );
}

function PortalCanvas() {
  return (
    <div className="portal-canvas" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5.8], fov: 43 }} dpr={[1, 1.5]}>
        <OrbitalScene />
      </Canvas>
    </div>
  );
}

function Dust() {
  const particles = useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    left: (i * 37.7) % 100, top: (i * 61.3) % 100, delay: (i % 9) * 0.7, duration: 8 + (i % 8) * 1.4,
    size: i % 5 === 0 ? 3 : 1.5,
  })), []);
  return <div className="dust" aria-hidden="true">{particles.map((p, i) => <i key={i} style={{ left: p.left + "%", top: p.top + "%", animationDelay: p.delay + "s", animationDuration: p.duration + "s", width: p.size, height: p.size }} />)}</div>;
}

function WhimsyLayer() {
  const motes = Array.from({ length: 18 }, (_, i) => ({
    left: (i * 47.3 + 8) % 100,
    top: (i * 31.7 + 6) % 100,
    delay: (i % 7) * 0.8,
    duration: 12 + (i % 6) * 2,
    size: i % 4 === 0 ? 5 : 3,
  }));
  return <div className="whimsy-layer" aria-hidden="true">
    {motes.map((m, i) => <motion.i key={i} className={i % 5 === 0 ? "whimsy-mote petal" : "whimsy-mote"}
      style={{ left: m.left + "%", top: m.top + "%", width: m.size, height: m.size }}
      animate={{ y: [0, -34, -10, -48, 0], x: [0, i % 2 ? 16 : -14, 5, i % 2 ? -8 : 12, 0], opacity: [0, .85, .45, .9, 0], rotate: [0, 90, 180, 270, 360] }}
      transition={{ duration: m.duration, delay: m.delay, repeat: Infinity, ease: "easeInOut" }} />)}
    <motion.span className="whimsy-butterfly butterfly-one" animate={{ x: [0, 42, 18, -18, 0], y: [0, -24, 8, -30, 0], rotate: [-8, 12, -4, 8, -8] }} transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}>🦋</motion.span>
    <motion.span className="whimsy-butterfly butterfly-two" animate={{ x: [0, -30, 10, 28, 0], y: [0, 18, -20, 12, 0], rotate: [8, -10, 6, -8, 8] }} transition={{ duration: 23, delay: 3, repeat: Infinity, ease: "easeInOut" }}>🦋</motion.span>
  </div>;
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <motion.div className="section-heading" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .85, ease: [.22, 1, .36, 1] }}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{copy}</p><span className="heading-glint" /></motion.div>;
}

export default function Home() {
  const [activeRealm, setActiveRealm] = useState<string | null>(null);
  const [activeRelic, setActiveRelic] = useState<number | null>(null);
  const [heroOpen, setHeroOpen] = useState(false);
  const [selectedHeroName, setSelectedHeroName] = useState("Captain America");
  const [companionMood, setCompanionMood] = useState(0);
  const [companionSpark, setCompanionSpark] = useState(0);
  const [collected, setCollected] = useState<string[]>([]);
  const [messageOpen, setMessageOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [archiveFilter, setArchiveFilter] = useState("All");
  const [showAllHeroes, setShowAllHeroes] = useState(false);
  const reduced = useReducedMotion();
  const contentRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroes = [
    { name: "Captain America", alias: "The First Avenger", universe: "Earth-616", type: "Avengers", accent: "#9db9ff", note: "A steady shield in a world that never stops changing.", featured: true },
    { name: "Iron Man", alias: "Genius. Inventor. Hero.", universe: "Earth-616", type: "Avengers", accent: "#f0a16e", note: "A brilliant mind with a heart bigger than the armour." },
    { name: "Thor", alias: "God of Thunder", universe: "Asgard", type: "Avengers", accent: "#a9b8ff", note: "Thunder, wonder, and a very human sense of humour." },
    { name: "Black Panther", alias: "King of Wakanda", universe: "Earth-616", type: "Avengers", accent: "#c79bff", note: "Grace, courage, and a legacy that reaches beyond worlds." },
    { name: "Spider-Man", alias: "Your friendly neighbourhood hero", universe: "Earth-616", type: "Street-level", accent: "#ff9b9b", note: "The universe feels closer when someone chooses to help." },
    { name: "Doctor Strange", alias: "Master of the Mystic Arts", universe: "Multiverse", type: "Mystic", accent: "#e4a477", note: "Some doors open only when curiosity leads the way." },
    { name: "Captain Marvel", alias: "The Cosmic Protector", universe: "Cosmic", type: "Cosmic", accent: "#9dd7e8", note: "A light that refuses to be dimmed." },
    { name: "Scarlet Witch", alias: "The Scarlet Witch", universe: "Multiverse", type: "Mystic", accent: "#ff8da7", note: "Reality bends around a will shaped by love and loss." },
    { name: "Loki", alias: "God of Stories", universe: "Multiverse", type: "Mystic", accent: "#9cceaa", note: "Every version has a story still waiting to be told." },
    { name: "Black Widow", alias: "The Red in the Ledger", universe: "Earth-616", type: "Avengers", accent: "#c4a8ff", note: "Quiet courage can change the shape of a battle." },
    { name: "Wolverine", alias: "The Best There Is", universe: "X-Men", type: "Mutants", accent: "#e7c77c", note: "Resilience is its own kind of superpower." },
    { name: "Deadpool", alias: "The Merc with a Mouth", universe: "Multiverse", type: "Mutants", accent: "#ff7777", note: "Even chaos deserves a little comic relief." },
  ];
  const filteredHeroes = heroes.filter(h => archiveFilter === "All" || h.type === archiveFilter);
  const selectedHero = heroes.find(h => h.name === selectedHeroName) ?? heroes[0];
  const revealRelic = (name: string) => setCollected(prev => prev.includes(name) ? prev : [...prev, name]);
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });

  return (
    <main ref={contentRef}>
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} />
      <Dust />
      <WhimsyLayer />
      <nav className="topbar">
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); jump("top"); }}><span className="brand-mark">✧</span><span>DREAMVERSE <small>WORLD 04</small></span></a>
        <div className="nav-links"><button onClick={() => jump("nexus")}>Nexus</button><button onClick={() => jump("archives")}>Archives</button><button onClick={() => jump("vault")}>Cosmic Vault</button><button onClick={() => jump("little-things")}>Little Things</button></div>
        <button className="sound-toggle" onClick={() => setSoundOn(v => !v)} aria-label={soundOn ? "Turn sound indicator off" : "Turn sound indicator on"}><AudioLines size={15} /> <span>{soundOn ? "SOUND ON" : "SOUND OFF"}</span></button>
      </nav>

      <section id="top" className="hero">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="hero-kicker"><span /> A NEW DIMENSION AWAITS <span /></motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.15 }}>THE<br /><em>MULTIVERSE</em></motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.35 }}>A universe shaped around the stories you love.<br />A little place to explore, smile, and make your own.</motion.p>
          <motion.button className="primary-cta" onClick={() => jump("nexus")} whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.97 }}><span className="cta-icon"><Play size={14} fill="currentColor" /></span> ENTER THE MULTIVERSE <ArrowRight size={16} /></motion.button>
          <div className="hero-footnote"><span>01 / 04</span><span>AN EXPERIENCE IN SIX CHAPTERS</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <PortalCanvas />
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-tag tag-left"><span>DIMENSIONAL SIGNATURE</span><b>TVA-04 / 616</b></div>
        <div className="hero-tag tag-right"><span>REALITY STATUS</span><b><i /> STABLE</b></div>
      </section>

      <section id="nexus" className="nexus-section section-pad">
        <SectionHeading eyebrow="CHAPTER 02 — THE NEXUS" title="Where worlds meet." copy="A quiet point between realities. Choose a gateway and let curiosity do the rest." />
        <div className="nexus-layout">
          <div className="nexus-core">
            <div className="core-grid" />
            <div className="core-ring ring-a" /><div className="core-ring ring-b" /><div className="core-ring ring-c" />
            <div className="core-orb"><span>✧</span></div>
            <div className="core-label"><span>THE NEXUS</span><b>ALL REALITIES CONNECT HERE</b></div>
            <div className="coordinate coord-a">N 42° 06′ 12″</div><div className="coordinate coord-b">RIFT SIGNATURE: ACTIVE</div>
          </div>
          <div className="realm-list">
            {realms.map((realm, i) => <motion.button key={realm.id} className={`realm-row ${activeRealm === realm.id ? "selected" : ""}`} onClick={() => { setActiveRealm(realm.id); jump(realm.id === "archives" ? "archives" : realm.id === "relics" ? "vault" : "little-things"); }} whileHover={{ x: 5 }}>
              <span className="realm-index">0{i + 1}</span><span className="realm-symbol">{realm.symbol}</span><span className="realm-text"><b>{realm.name}</b><small>{realm.subtitle}</small></span><ArrowRight size={17} />
            </motion.button>)}
            <div className="nexus-readout"><span>LIVE DIMENSIONAL READOUT</span><b><i /> 3 GATEWAYS DISCOVERED</b><small>More paths may reveal themselves as you explore.</small></div>
          </div>
        </div>
      </section>

      <section id="archives" className="archives-section section-pad">
        <SectionHeading eyebrow="CHAPTER 03 — HERO ARCHIVES" title="Legends leave a light." copy="Across timelines and galaxies, every hero carries a different kind of courage. Explore a few of the stories held in this archive." />
        <div className="archive-toolbar"><div className="archive-filters">{["All", "Avengers", "Mystic", "Cosmic", "Mutants", "Street-level"].map(f => <button key={f} className={archiveFilter === f ? "active" : ""} onClick={() => setArchiveFilter(f)}>{f}</button>)}</div><span>{filteredHeroes.length.toString().padStart(2, "0")} ENTRIES FOUND</span></div>
        <div className="hero-archive-grid">
          {filteredHeroes.slice(0, showAllHeroes ? filteredHeroes.length : 8).map((hero, i) => <motion.button key={hero.name} className={`hero-entry ${hero.featured ? "featured" : ""}`} data-character={hero.name.toLowerCase().replaceAll(" ", "-")} onClick={() => { setSelectedHeroName(hero.name); setHeroOpen(true); }} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.045 }}>
            <div className="entry-art" style={{ "--accent": hero.accent } as React.CSSProperties}>
              <div className="entry-aura" /><div className="entry-sigil">{hero.name === "Captain America" ? <Shield /> : hero.name === "Iron Man" ? <Zap /> : hero.name === "Doctor Strange" ? <Orbit /> : <SparkleIcon />}</div>
              {hero.featured && <span className="entry-featured">FEATURED ARCHIVE</span>}<span className="entry-scan">FILE / 0{i + 1}</span>
              <span className="entry-plus"><Plus size={17} /></span>
            </div>
            <div className="entry-meta"><span>{hero.universe.toUpperCase()}</span><small>{hero.type.toUpperCase()}</small></div>
            <h3>{hero.name}</h3><p>{hero.alias}</p>
          </motion.button>)}
        </div>
        <button className="text-link" onClick={() => setShowAllHeroes(v => !v)}>{showAllHeroes ? "SHOW FEWER ARCHIVES" : "EXPLORE ALL ARCHIVES"} <ArrowRight size={15} /></button>
        <div className="captain-feature">
          <div className="captain-graphic"><div className="shield-outer"><div className="shield-mid"><div className="shield-inner">★</div></div></div><span className="graphic-caption">THE SYMBOL OF A PROMISE</span></div>
          <div className="captain-copy"><span className="eyebrow">A SPECIAL ARCHIVE · EARTH-616</span><h3>Captain America</h3><p className="captain-alias">THE FIRST AVENGER</p><p>Not every hero is defined by how powerful they are. Some are remembered for standing their ground, keeping their word, and choosing to protect even when the odds feel impossible.</p><div className="captain-stats"><span><small>KNOWN FOR</small><b>COURAGE</b></span><span><small>SYMBOL</small><b>THE SHIELD</b></span><span><small>LEGACY</small><b>HOPE</b></span></div><button className="outline-cta" onClick={() => { setSelectedHeroName("Captain America"); setHeroOpen(true); }}>OPEN CHARACTER FILE <ArrowRight size={15} /></button></div>
        </div>
      </section>

      <section id="vault" className="vault-section section-pad">
        <SectionHeading eyebrow="CHAPTER 04 — COSMIC EXPERIENCES" title="Six forces. One universe." copy="The Cosmic Vault holds six relics, each tied to a force that shapes reality. Select one to reveal its story and a small discovery mission." />
        <div className="vault-layout">
          <div className="relic-wheel">
            <div className="wheel-orbit" /><div className="wheel-centre"><Atom size={26} /><span>INFINITY<br />PROTOCOL</span></div>
            {relics.map((r, i) => <button key={r.name} className={`relic-node node-${i} ${activeRelic === i ? "chosen" : ""} ${collected.includes(r.name) ? "found" : ""}`} style={{ "--relic": r.colour } as React.CSSProperties} onClick={() => setActiveRelic(i)} aria-label={r.name + " relic"}><span className="node-icon">{["◉", "◷", "◈", "✺", "⌘", "♡"][i]}</span><small>{r.name.toUpperCase()}</small>{collected.includes(r.name) && <i>✓</i>}</button>)}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={activeRelic ?? "idle"} className="relic-detail" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.35 }}>
              {activeRelic === null ? <><span className="eyebrow">AWAITING SELECTION</span><h3>Choose a relic.</h3><p>Each symbol in the vault holds a different story. Select one on the left to begin.</p><div className="vault-hint"><SparkleIcon size={18} /> <span>Six relics are waiting to be discovered.</span></div></> : <><span className="eyebrow" style={{ color: relics[activeRelic].colour }}>RELIC 0{activeRelic + 1} / COSMIC VAULT</span><h3>{relics[activeRelic].name}</h3><span className="relic-domain">{relics[activeRelic].domain}</span><p>{relics[activeRelic].description}</p><div className="mission"><span>DISCOVERY MISSION</span><b>{relics[activeRelic].mission}</b></div><button className={`primary-cta small ${collected.includes(relics[activeRelic].name) ? "completed" : ""}`} onClick={() => revealRelic(relics[activeRelic].name)}>{collected.includes(relics[activeRelic].name) ? <><BadgeCheck size={15} /> RELIC DISCOVERED</> : <>MARK AS DISCOVERED <ArrowRight size={15} /></>}</button></>}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="collection-progress"><span>VAULT COLLECTION</span><div><i style={{ width: (collected.length / 6 * 100) + "%" }} /></div><b>{collected.length} / 6</b></div>
      </section>

      <section id="little-things" className="little-section section-pad">
        <SectionHeading eyebrow="CHAPTER 05 — THE LITTLE THINGS" title="Even galaxies have little wonders." copy="A softer corner of the multiverse. Stay for a moment, meet a tiny companion, and see what you might discover." />
        <div className="companion-world">
          <div className="companion-scene">
            <div className="moon-glow" /><div className="mini-planet planet-one" /><div className="mini-planet planet-two" />
            <div className="companion" onClick={() => { setCompanionMood(v => (v + 1) % 3); setCompanionSpark(v => v + 1); }} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { setCompanionMood(v => (v + 1) % 3); setCompanionSpark(v => v + 1); } }} aria-label="Interact with the little companion">
              <div className="companion-antenna"><i /></div><div className="companion-body"><div className="companion-ear ear-left" /><div className="companion-ear ear-right" /><div className="companion-face"><i className={companionMood === 2 ? "blink" : ""} /><i className={companionMood === 2 ? "blink" : ""} /><span>{["⌣", "ᴗ", "♡"][companionMood]}</span></div><div className="companion-blush blush-left" /><div className="companion-blush blush-right" /></div><div className="companion-feet"><i /><i /></div>
            </div>
            <AnimatePresence>{companionSpark > 0 && <motion.div key={companionSpark} className="companion-heartburst" initial={{ opacity: 0, scale: .4, y: 18 }} animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 1.5], y: -72 }} transition={{ duration: 1.5 }}><span>♡</span><i>✦</i><b>✧</b></motion.div>}</AnimatePresence>
            <div className="companion-shadow" /><span className="scene-caption">A SMALL FRIEND FROM SOMEWHERE BETWEEN THE STARS</span>
          </div>
          <div className="companion-note"><span className="eyebrow">YOUR LITTLE COMPANION · ALWAYS CURIOUS</span><h3>A little hello, just for you.</h3><p>{["I was keeping this little corner warm until you arrived. Take your time exploring.", "You found your way back! I saved a tiny starlight for this visit.", "I have a secret: the smallest details can make the biggest smiles."][companionMood]}</p><button className="outline-cta" onClick={() => setCompanionMood(v => (v + 1) % 3)}>SAY HELLO <Heart size={15} /></button><div className="hidden-discovery" onClick={() => setMessageOpen(true)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && setMessageOpen(true)}><Fingerprint size={17} /><span><b>PSST… A LITTLE SECRET</b><small>There&apos;s something tucked away for you.</small></span><ArrowRight size={15} /></div></div>
        </div>
      </section>

      <section className="finale-section">
        <div className="finale-stars" aria-hidden="true"><div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(2px 2px at 12% 22%, #fff 45%, transparent 100%), radial-gradient(1.5px 1.5px at 31% 68%, #d8c4ff 45%, transparent 100%), radial-gradient(2px 2px at 72% 18%, #fff 45%, transparent 100%), radial-gradient(1.5px 1.5px at 88% 74%, #e9c8ff 45%, transparent 100%), radial-gradient(1px 1px at 54% 42%, #fff 45%, transparent 100%)", backgroundSize: "340px 260px" }} /></div>
        <span className="eyebrow">CHAPTER 06 — BEYOND THE LAST PORTAL</span>
        <div className="finale-emblem">✧</div>
        <h2>Some universes<br /><em>stay with us.</em></h2>
        <p>Worlds may have endless edges, but the smallest moments are often the ones that make them feel like home.</p>
        <button className="primary-cta" onClick={() => { setMessageOpen(true); }}><Heart size={15} /> OPEN THE LAST LITTLE SECRET <ArrowRight size={15} /></button>
        <a className="return-link" href="#top" onClick={e => { e.preventDefault(); jump("top"); }}><ArrowLeft size={14} /> RETURN TO THE BEGINNING</a>
        <div className="finale-signature">A LITTLE WORLD WITHIN THE DREAMVERSE <span>✦</span> MADE WITH CARE</div>
      </section>

      <footer className="footer"><span>DREAMVERSE / WORLD 04</span><span>AN UNIVERSE OF POSSIBILITIES</span><span>✧</span></footer>

      <AnimatePresence>
        {heroOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setHeroOpen(false)}><motion.div className="hero-modal" initial={{ opacity: 0, y: 25, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setHeroOpen(false)} aria-label="Close"><X /></button><span className="eyebrow">CHARACTER FILE · {selectedHero.universe.toUpperCase()}</span><div className="modal-shield"><div>{selectedHero.name === "Captain America" ? "★" : "✦"}</div></div><h3>{selectedHero.name}</h3><span className="modal-subtitle">{selectedHero.alias.toUpperCase()}</span><p>{selectedHero.note}</p><div className="modal-quote">{selectedHero.name === "Captain America" ? "A symbol of courage, hope, and keeping your word." : "Every hero carries a story worth discovering."}</div><span className="modal-foot">ARCHIVE STATUS · OPEN</span></motion.div></motion.div>}
        {messageOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMessageOpen(false)}><motion.div className="secret-modal" initial={{ opacity: 0, y: 25, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setMessageOpen(false)} aria-label="Close"><X /></button><span className="secret-star">✧</span><span className="eyebrow">A LITTLE NOTE FROM THIS UNIVERSE</span><h3>For the curious soul.</h3><p>I didn’t want this to feel like just another website to scroll through. I wanted to make a little place you could wander around, discover things at your own pace, and maybe find a moment that makes you smile. Every detail is here because I wanted to make something thoughtful, not because I expect anything in return. You don’t have to finish anything, reply to anything, or feel a certain way. I’m just happy if this little universe gives you a few lovely moments.</p><span className="secret-sign">A small corner of the Dreamverse ♡</span></motion.div></motion.div>}
      </AnimatePresence>
    </main>
  );
}
