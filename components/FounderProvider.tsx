"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { founders, type Founder } from "@/data/founders";

type FounderTrigger = HTMLElement | SVGElement;
type FounderContextValue = { openFounder: (id: string, trigger?: FounderTrigger | null) => void };
const FounderContext = createContext<FounderContextValue | null>(null);

export function useFounderDialog() {
  const value = useContext(FounderContext);
  if (!value) throw new Error("useFounderDialog deve estar dentro de FounderProvider");
  return value;
}

export default function FounderProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<Founder | null>(null);
  const triggerRef = useRef<FounderTrigger | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openFounder = useCallback((id: string, trigger?: FounderTrigger | null) => {
    const founder = founders.find((entry) => entry.id === id);
    if (!founder) return;
    triggerRef.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setActive(founder);
    requestAnimationFrame(() => dialogRef.current?.showModal());
  }, []);

  const close = () => {
    dialogRef.current?.close();
    triggerRef.current?.focus();
  };

  return <FounderContext.Provider value={{ openFounder }}>
    {children}
    <dialog ref={dialogRef} className="founder-dialog" aria-labelledby="founder-name" onClick={(event) => { if (event.target === dialogRef.current) close(); }} onClose={() => setActive(null)}>
      {active && <>
        <button className="dialog-close" type="button" aria-label="Fechar perfil" onClick={close}>×</button>
        <div className="dialog-index">PERFIL DA EQUIPE <span>/{active.id.slice(-2)}</span></div>
        <div className="dialog-content">
          <div className="dialog-portrait" aria-hidden="true"><span>{active.id.slice(-2)}</span><div>Perfil em<br />preparação</div></div>
          <div className="dialog-copy">
            <div className="section-kicker">EQUIPE SOLUMIO</div>
            <h2 id="founder-name">{active.name}</h2>
            {active.role && <p className="dialog-role">{active.role}</p>}
            {active.bio && <p>{active.bio}</p>}
            {active.skills.length > 0 && <div className="dialog-detail"><strong>Competências</strong><p>{active.skills.join(" · ")}</p></div>}
            {active.projects.length > 0 && <div className="dialog-detail"><strong>Projetos</strong><p>{active.projects.join(" · ")}</p></div>}
            {active.education && <div className="dialog-detail"><strong>Formação</strong><p>{active.education}</p></div>}
            {active.links.length > 0 && <div className="dialog-links">{active.links.map((link) => <a href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div>}
            {!active.role && !active.bio && <p className="profile-pending">Este perfil será preenchido com informações revisadas pelo próprio integrante.</p>}
          </div>
        </div>
      </>}
    </dialog>
  </FounderContext.Provider>;
}
