export default function Contact() {
  return <section className="contact section-wrap" id="contato" aria-labelledby="contact-title">
    <div className="contact-panel">
      <div><div className="section-kicker">VAMOS CONVERSAR?</div><h2 id="contact-title">Tem um desafio<br />na sua operação?</h2><p>Conta pra gente o que está travando. A primeira conversa serve para entender o problema e ver se faz sentido construir uma solução juntos.</p></div>
      <form className="contact-form" aria-describedby="contact-status">
        <label>Seu nome<input name="name" autoComplete="name" placeholder="Como podemos te chamar?" /></label>
        <label>Seu e-mail<input name="email" type="email" autoComplete="email" placeholder="voce@empresa.com" /></label>
        <label>O que você precisa?<textarea name="message" rows={3} placeholder="Um pouco sobre o desafio..." /></label>
        <button className="button button-primary" type="button" disabled>Enviar mensagem <span aria-hidden="true">↗</span></button>
        <span id="contact-status">Formulário em configuração. Seu endereço de contato e a integração de envio ainda precisam ser cadastrados.</span>
      </form>
    </div>
    <footer className="site-footer"><a className="footer-brand" href="#inicio">SOLUMIO<span>© {new Date().getFullYear()}</span></a><p>Tecnologia séria. Personalidade própria.</p><a href="#inicio" className="back-top">Voltar ao topo ↑</a></footer>
  </section>;
}
