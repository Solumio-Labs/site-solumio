const services = [
  { no: "01", title: "Sistemas sob medida", text: "Ferramentas que acompanham o jeito que sua operação funciona — e ajudam a tirar atrito do caminho." },
  { no: "02", title: "Sites e aplicações", text: "Experiências digitais rápidas, bem pensadas e prontas para crescer com o seu negócio." },
  { no: "03", title: "Integrações e automação", text: "Conectamos fluxos e serviços para reduzir tarefas repetitivas e informação espalhada." },
  { no: "04", title: "Suporte e evolução", text: "Tecnologia não termina no deploy. A gente acompanha, corrige e melhora junto com você." },
];

export default function Services() {
  return <section className="services section-wrap" id="servicos" aria-labelledby="services-title">
    <div className="section-kicker">O QUE A GENTE FAZ</div>
    <div className="section-heading"><h2 id="services-title">Tecnologia a favor<br />do <em>seu trabalho.</em></h2><p>Menos tarefa no piloto automático. Mais espaço para fazer o que realmente move seu negócio.</p></div>
    <div className="service-list">{services.map((service) => <article className="service-item" key={service.no}><span className="service-number">{service.no}</span><h3>{service.title}</h3><p>{service.text}</p><span className="service-arrow" aria-hidden="true">↗</span></article>)}</div>
  </section>;
}
