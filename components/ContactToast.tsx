"use client";

import { useEffect, useState } from "react";

export default function ContactToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <aside className="contact-toast" role="status" aria-live="polite" style={{ backdropFilter: "blur(22px)", WebkitBackdropFilter: "blur(22px)" }}>
      <span className="contact-toast-mark" aria-hidden="true">S</span>
      <div className="contact-toast-copy">
        <strong>Vamos conversar?</strong>
        <p>Tem um projeto em mente? Entre em contato com a Solumio.</p>
      </div>
      <button className="contact-toast-close" type="button" aria-label="Fechar notificação" onClick={() => setVisible(false)}>×</button>
    </aside>
  );
}
