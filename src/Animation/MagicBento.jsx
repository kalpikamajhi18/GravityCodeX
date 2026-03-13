import { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";
import React from "react";

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 400;
const DEFAULT_GLOW_COLOR = "132, 0, 255";
const MOBILE_BREAKPOINT = 768;

const cardData = [
  {
    color: "#060010",
    title: "Discover",
    description:
      "Create visual identities that align with your voice and make lasting impressions.",
    label: "/01",
  },
  {
    color: "#060010",
    title: "Design",
    description:
      "Shape powerful experiences with purpose-driven creativity and thoughtful execution",
    label: "/02",
  },
  {
    color: "#060010",
    title: "Develop",
    description:
      "Build scalable solutions that bring your vision to life with precision.",
    label: "/03",
  },
  {
    color: "#060010",
    title: "Launch & Grow",
    description:
      "Introduce your brand with impact through strategic rollouts.",
    label: "/04",
  },
];

const createParticleElement = (x, y, color) => {
  const el = document.createElement("div");
  el.className = "particle";
  el.style.cssText = `
    position:absolute;
    width:4px;
    height:4px;
    border-radius:50%;
    background:rgba(${color},1);
    box-shadow:0 0 8px rgba(${color},0.7);
    pointer-events:none;
    left:${x}px;
    top:${y}px;
  `;
  return el;
};

const useMobileDetection = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
};

const ParticleCard = ({
  children,
  className,
  style,
  glowColor,
  particleCount,
  disableAnimations,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    if (disableAnimations || !ref.current) return;
    const el = ref.current;

    const handleEnter = () => {
      for (let i = 0; i < particleCount; i++) {
        const rect = el.getBoundingClientRect();
        const particle = createParticleElement(
          Math.random() * rect.width,
          Math.random() * rect.height,
          glowColor
        );
        el.appendChild(particle);

        gsap.fromTo(
          particle,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: "back.out(1.7)",
          }
        );

        gsap.to(particle, {
          x: (Math.random() - 0.5) * 120,
          y: (Math.random() - 0.5) * 120,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    };

    const handleLeave = () => {
      const particles = el.querySelectorAll(".particle");
      particles.forEach((p) => {
        gsap.to(p, {
          opacity: 0,
          scale: 0,
          duration: 0.3,
          onComplete: () => p.remove(),
        });
      });
    };

    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [disableAnimations, glowColor, particleCount]);

  return (
    <div
      ref={ref}
      className={`${className} relative overflow-hidden`}
      style={style}
    >
      {children}
    </div>
  );
};

const MagicBento = ({
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  disableAnimations = false,
}) => {
  const gridRef = useRef(null);
  const isMobile = useMobileDetection();
  const shouldDisable = disableAnimations || isMobile;

  useEffect(() => {
    if (shouldDisable || !gridRef.current) return;

    const spotlight = document.createElement("div");
    spotlight.style.cssText = `
      position:fixed;
      width:${spotlightRadius * 2}px;
      height:${spotlightRadius * 2}px;
      border-radius:50%;
      pointer-events:none;
      background:radial-gradient(circle,
        rgba(${glowColor},0.25) 0%,
        rgba(${glowColor},0.12) 30%,
        transparent 70%);
      mix-blend-mode:screen;
      opacity:0;
      transform:translate(-50%,-50%);
      z-index:100;
    `;
    document.body.appendChild(spotlight);

    const move = (e) => {
      gsap.to(spotlight, {
        left: e.clientX,
        top: e.clientY,
        opacity: 1,
        duration: 0.2,
      });
    };

    const leave = () => {
      gsap.to(spotlight, { opacity: 0, duration: 0.4 });
    };

    document.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      spotlight.remove();
    };
  }, [shouldDisable, glowColor, spotlightRadius]);

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
    >
      {cardData.map((card, i) => (
        <ParticleCard
          key={i}
          glowColor={glowColor}
          particleCount={particleCount}
          disableAnimations={shouldDisable}
          className="relative p-8 rounded-3xl border border-white/10 bg-[#060010] text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(132,0,255,0.25)]"
        >
          <span className="text-white/40 text-3xl">{card.label}</span>
          <h3 className="text-3xl mt-4">{card.title}</h3>
          <p className="text-white/60 mt-3">{card.description}</p>
        </ParticleCard>
      ))}
    </div>
  );
};

export default MagicBento;