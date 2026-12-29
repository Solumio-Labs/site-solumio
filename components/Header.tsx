"use client";

import Image from "next/image";

export default function Header() {
  return <header className="site-header">
    <a className="brand" href="#inicio" aria-label="Solumio, início"><Image src="/images/logo-icone-transparente.png" alt="" width={48} height={48} priority /><span>Solumio</span></a>
    <nav className="primary-nav" aria-label="Navegação principal" style={{ backdropFilter: "blur(26px) saturate(135%)", WebkitBackdropFilter: "blur(26px) saturate(135%)" }}>
      <a className="active" href="#inicio">Home</a>
      <a href="#servicos">Serviços</a>
      <a href="#processo">Processo</a>
      <a href="#projetos">Projetos</a>
      <a href="#equipe">Equipe</a>
      <a href="#contato">Contato</a>
    </nav>
  </header>;
}
