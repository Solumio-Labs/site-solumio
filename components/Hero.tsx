"use client";

import Image from "next/image";
import { useId, useState } from "react";
import regions from "@/hero-regions.json";
import { founders } from "@/data/founders";
import { useFounderDialog } from "@/components/FounderProvider";

const [, , imageWidth, imageHeight] = regions.viewBox;
type Region = (typeof regions.regions)[number];

export default function Hero() {
  const revealId = useId();
  const revealMask = `url(#${revealId})`;
  const [hovered, setHovered] = useState<Region | null>(null);
  const [focused, setFocused] = useState<Region | null>(null);
  const selected = hovered ?? focused;
  const { openFounder } = useFounderDialog();

  return <section className="hero" id="inicio" aria-labelledby="hero-title">
    <div className="hero-stage">
      <Image className="hero-image silhouette" src="/images/hero-fundadores-equipe-silhueta.png" alt="Quatro integrantes da equipe Solumio reunidos sob iluminação violeta" fill priority sizes="100vw" unoptimized />
      <Image
        className="hero-image reveal"
        src="/images/hero-fundadores-equipe.png"
        alt=""
        fill
        priority
        sizes="100vw"
        unoptimized
        style={{ maskImage: revealMask, WebkitMaskImage: revealMask }}
      />
      <svg className="team-hotspots" viewBox={regions.viewBox.join(" ")} preserveAspectRatio="none" aria-label="Perfis dos integrantes da equipe">
        <defs>
          <mask id={revealId} maskContentUnits="objectBoundingBox" x="0" y="0" width="1" height="1" fill="white">
            <rect className={`founder-light-base${selected ? "" : " is-visible"}`} width="1" height="1" />
            {regions.regions.map((region) => (
              <path
                key={region.id}
                className={`founder-light${selected === region ? " is-visible" : ""}`}
                d={region.path}
                fillRule="evenodd"
                transform={`scale(${1 / imageWidth} ${1 / imageHeight})`}
              />
            ))}
          </mask>
        </defs>
        {regions.regions.map((region) => {
          const person = founders.find((founder) => founder.id === region.id)!;
          return (
            <path
              key={region.id}
              className={`founder-region${selected === region ? " is-selected" : ""}${hovered === region ? " is-hovered" : ""}`}
              d={region.path}
              fillRule="evenodd"
              tabIndex={0}
              role="button"
              aria-label={`Abrir perfil: ${person.name}`}
              onFocus={(event) => {
                if (!event.currentTarget.matches(":focus-visible")) return;
                setFocused(region);
              }}
              onBlur={() => setFocused(null)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(region);
              }}
              onPointerLeave={(event) => {
                const target = event.relatedTarget;
                if (target instanceof Element && target.closest(".founder-tooltip")) return;
                setHovered(null);
              }}
              onClick={(event) => openFounder(region.id, event.currentTarget)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                openFounder(region.id, event.currentTarget);
              }}
            />
          );
        })}
      </svg>
      <button
        className={`founder-tooltip${selected ? " is-visible" : ""}`}
        type="button"
        aria-hidden={!selected}
        disabled={!selected}
        onPointerEnter={() => { if (selected) setHovered(selected); }}
        onPointerLeave={() => setHovered(null)}
        onClick={() => { if (selected) openFounder(selected.id); }}
      >
        <span>{selected ? founders.find((person) => person.id === selected.id)?.name : ""}</span>
        <small>Ver perfil</small>
      </button>
    </div>
    <div className="hero-content">
      <div className="hero-eyebrow"><span /> DESENVOLVIMENTO DIGITAL</div>
      <h1 id="hero-title">Soluções digitais<br />que geram <em>resultado.</em></h1>
      <p className="hero-subtitle">Desenvolvimento de sites, sistemas e aplicações sob medida para o seu negócio.</p>
      <p className="hero-hint"><span className="hint-icon" aria-hidden="true">⌖</span><span className="hint-desktop">Passe o mouse sobre a equipe<br />para conhecer cada integrante.</span><span className="hint-mobile">Toque em um integrante<br />para abrir seu perfil.</span></p>
    </div>
  </section>;
}
