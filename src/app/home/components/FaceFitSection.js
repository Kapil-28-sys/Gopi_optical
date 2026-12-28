"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useRef, useState } from "react";

const audiences = ["All", "Men", "Women", "Kids", "Silvers"];
const models = [
  { id: "silver-man", audience: "Silvers", faceShape: "Diamond", label: "THE SILVER EDIT", name: "The modern classic", image: "/images/Full_Length_Models_No_BG/silver_man_navy_blazer_clean.png", alt: "Silver male full-length model wearing browline glasses", style: "Browline frames / Diamond face" },
  { id: "silver-woman", audience: "Silvers", faceShape: "Diamond", label: "THE SILVER EDIT", name: "Quiet confidence", image: "/images/Full_Length_Models_No_BG/silver_woman_saree_clean.png", alt: "Silver female full-length model wearing glasses", style: "Soft cat-eye / Diamond face" },
  { id: "adult-man", audience: "Men", faceShape: "Round", label: "THE MEN’S EDIT", name: "Everyday definition", image: "/images/Full_Length_Models_No_BG/adult_man_brown_suit_clean.png", alt: "Adult male full-length model wearing rectangular glasses", style: "Rectangular frames / Round face" },
  { id: "adult-woman", audience: "Women", faceShape: "Oval", label: "THE WOMEN’S EDIT", name: "A shape of your own", image: "/images/Full_Length_Models_No_BG/adult_woman_mint_orange_clean.png", alt: "Adult female full-length model wearing glasses", style: "Wayfarer frames / Oval face" },
  { id: "girl", audience: "Kids", faceShape: "Heart", label: "THE KIDS’ EDIT", name: "Little frames, big days", image: "/images/Full_Length_Models_No_BG/kid_girl_mint_coral_clean.png", alt: "Girl model wearing oval glasses", style: "Oval frames / Heart face" },
  { id: "boy", audience: "Kids", faceShape: "Square", label: "THE KIDS’ EDIT", name: "Ready for anything", image: "/images/Full_Length_Models_No_BG/kid_boy_navy_clean.png", alt: "Boy model wearing round glasses", style: "Round frames / Square face" },
];
const audienceTitle = { All: "Everyone", Men: "Men", Women: "Women", Kids: "Kids", Silvers: "Silvers" };

export default function FaceFitSection() {
  const [audience, setAudience] = useState("Silvers");
  const [activeId, setActiveId] = useState(models[0].id);
  const [modelTilt, setModelTilt] = useState({ x: 0, y: 0 });
  const [slideDirection, setSlideDirection] = useState(1);
  const dragStartRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const visibleModels = useMemo(() => audience === "All" ? models : models.filter((model) => model.audience === audience), [audience]);
  const activeIndex = Math.max(0, visibleModels.findIndex((model) => model.id === activeId));
  const activeModel = visibleModels[activeIndex] || visibleModels[0];
  const globalIndex = models.findIndex((model) => model.id === activeModel.id);
  const previousModel = models[(globalIndex - 1 + models.length) % models.length];
  const nextModel = models[(globalIndex + 1) % models.length];
  const move = (direction) => {
    const nextModel = models[(globalIndex + direction + models.length) % models.length];
    setSlideDirection(direction);
    setAudience(nextModel.audience);
    setActiveId(nextModel.id);
    setModelTilt({ x: 0, y: 0 });
  };

  return (
    <section className="face-fit-section" id="face-fit" aria-labelledby="face-fit-title">
      <div className="face-fit-showroom">
        <header className="face-fit-showroom-heading">
          <p>GOPI OPTICALS / PERSONAL FIT</p>
          <h2 id="face-fit-title">Shop for <span className="face-fit-title-word-window"><AnimatePresence mode="wait" initial={false}><motion.em key={activeModel.audience} initial={reduceMotion ? false : { rotateX: -88, y: 12, opacity: 0 }} animate={{ rotateX: 0, y: 0, opacity: 1 }} exit={reduceMotion ? undefined : { rotateX: 88, y: -12, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.2, 0.72, 0.22, 1] }}>{audienceTitle[activeModel.audience]}</motion.em></AnimatePresence></span></h2>
          <span>Frames that meet you where you are.</span>
        </header>

        <div className="face-fit-audiences" role="group" aria-label="Shop eyewear by audience">
          {audiences.map((item) => (
            <motion.button key={item} type="button" aria-pressed={audience === item} className={audience === item ? "selected" : ""} onClick={() => { setAudience(item); setActiveId((item === "All" ? models : models.filter((model) => model.audience === item))[0].id); setModelTilt({ x: 0, y: 0 }); }} whileTap={reduceMotion ? undefined : { scale: 0.96 }}>
              {audience === item && <motion.span className="face-fit-audience-indicator" layoutId="face-fit-audience-indicator" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="face-fit-audience-label">{item}</span>
            </motion.button>
          ))}
        </div>

        <div
          className="face-fit-showcase"
          onPointerDown={(event) => { dragStartRef.current = { x: event.clientX, y: event.clientY }; }}
          onPointerUp={(event) => {
            if (!dragStartRef.current) return;
            const dx = event.clientX - dragStartRef.current.x;
            const dy = event.clientY - dragStartRef.current.y;
            dragStartRef.current = null;
            if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.15) move(dx < 0 ? 1 : -1);
          }}
          onPointerCancel={() => { dragStartRef.current = null; }}
          onPointerMove={(event) => {
            if (reduceMotion || event.pointerType === "touch") return;
            const bounds = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            setModelTilt({ x: Number((x * 4).toFixed(2)), y: Number((y * -3).toFixed(2)) });
          }}
          onPointerLeave={() => setModelTilt({ x: 0, y: 0 })}
        >
          <div className="face-fit-side-preview side-left" aria-hidden="true">
            <Image src={previousModel.image} alt="" fill sizes="20vw" />
            <span>{previousModel.name}</span>
          </div>
          <div className="face-fit-side-preview side-right" aria-hidden="true">
            <Image src={nextModel.image} alt="" fill sizes="20vw" />
            <span>{nextModel.name}</span>
          </div>

          <button className="face-fit-arrow face-fit-arrow-prev" type="button" onClick={() => move(-1)} aria-label="Previous model"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18 9 12l6-6" /></svg></button>
          <button className="face-fit-arrow face-fit-arrow-next" type="button" onClick={() => move(1)} aria-label="Next model"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button>

          <div className="face-fit-platform" aria-hidden="true">
            <Image src="/images/Full_Length_Models_No_BG/luxury_gold_marble_podium_display.png" alt="" fill sizes="(max-width: 760px) 88vw, 52vw" />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              className="face-fit-model-photo"
              key={activeModel.id}
              initial={reduceMotion ? false : { opacity: 0, x: slideDirection > 0 ? 110 : -110, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, rotateX: modelTilt.y, rotateY: modelTilt.x, filter: "blur(0px)" }}
              exit={reduceMotion ? undefined : { opacity: 0, x: slideDirection > 0 ? -110 : 110, filter: "blur(4px)" }}
              transition={{ duration: reduceMotion ? 0 : 0.52, ease: [0.2, 0.72, 0.22, 1], rotateX: { duration: 0.18 }, rotateY: { duration: 0.18 } }}
            >
              <Image src={activeModel.image} alt={activeModel.alt} fill sizes="(max-width: 760px) 72vw, 25vw" priority />
              <figcaption><span>{activeModel.label} / {String(activeIndex + 1).padStart(2, "0")}</span><strong>{activeModel.name}</strong><small>{activeModel.style}</small></figcaption>
            </motion.figure>
          </AnimatePresence>
          <a className="face-fit-explore" href="#best-sellers">Explore <b aria-hidden="true">↗</b></a>
        </div>
      </div>
    </section>
  );
}
