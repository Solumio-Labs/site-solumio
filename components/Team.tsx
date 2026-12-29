"use client";

import { founders } from "@/data/founders";
import { useFounderDialog } from "@/components/FounderProvider";

export default function Team() {
  const { openFounder } = useFounderDialog();
  return <section className="team section-wrap" id="equipe" aria-labelledby="team-title">
    <div className="section-kicker">QUATRO AMIGOS, UM MESMO COMBINADO</div>
    <div className="team-intro" id="sobre"><h2 id="team-title">Gente de verdade.<br /><em>Parceria de verdade.</em></h2><div><p>Somos quatro amigos que decidiram construir soluções digitais com atenção ao que acontece depois da tela: os processos, as pessoas e os problemas reais de cada negócio.</p><p>Trabalhamos perto, explicamos as escolhas e cuidamos da qualidade em cada etapa.</p></div></div>
    <div className="team-list" aria-label="Conheça os integrantes da equipe">{founders.map((person, index) => <button key={person.id} type="button" onClick={(event) => openFounder(person.id, event.currentTarget)}><span className="team-index">0{index + 1}</span><span className="team-name">{person.name}</span><span className="team-role">Perfil em preparação</span><span className="team-open" aria-hidden="true">↗</span></button>)}</div>
    <p className="team-note">Os perfis individuais serão publicados depois que cada integrante revisar e aprovar suas informações.</p>
  </section>;
}
