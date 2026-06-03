import { useEffect, useRef } from "react";

const wpp = (msg) => `https://wa.me/5500000000000?text=${encodeURIComponent(msg)}`;

function Bloco({ bloco }) {
  switch (bloco.tipo) {
    case "intro":
      return <p className="bm-intro">{bloco.texto}</p>;
    case "subtitulo":
      return <h3 className="bm-subtitulo">{bloco.texto}</h3>;
    case "texto":
      return <p className="bm-texto">{bloco.texto}</p>;
    case "destaque":
      return <blockquote className="bm-destaque">{bloco.texto}</blockquote>;
    case "cta":
      return (
        <div className="bm-cta-box">
          <p>{bloco.texto}</p>
          <a href={wpp(bloco.msg)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            💬 {bloco.botao}
          </a>
        </div>
      );
    default:
      return null;
  }
}

export default function BlogModal({ post, onClose }) {
  const overlayRef  = useRef(null);
  const contentRef  = useRef(null);

  /* bloqueia scroll do body enquanto modal está aberto */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  /* fecha ao pressionar ESC */
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  /* fecha ao clicar fora do card */
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  /* animação de entrada */
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  }, []);

  if (!post) return null;

  return (
    <div
      ref={overlayRef}
      className="bm-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
    >
      <div
        ref={contentRef}
        className="bm-card"
        style={{ opacity: 0, transform: "translateY(40px)", transition: "opacity 0.4s ease, transform 0.4s ease" }}
      >
        {/* Header */}
        <div className="bm-header">
          <div className="bm-meta">
            <span className="bm-emoji">{post.emoji}</span>
            <span className="bm-categoria">{post.categoria}</span>
            <span className="bm-tempo">⏱️ {post.tempo} de leitura</span>
          </div>
          <button className="bm-close" onClick={onClose} aria-label="Fechar">✕</button>
        </div>

        {/* Título */}
        <h2 className="bm-titulo">{post.titulo}</h2>

        {/* Divisor */}
        <div className="bm-divisor" />

        {/* Conteúdo */}
        <div className="bm-body">
          {post.conteudo.map((bloco, i) => (
            <Bloco key={i} bloco={bloco} />
          ))}
        </div>

        {/* Footer */}
        <div className="bm-footer">
          <p>Gostou do conteúdo? Compartilhe com quem precisa.</p>
          <button className="bm-fechar-btn" onClick={onClose}>← Voltar para o Blog</button>
        </div>
      </div>
    </div>
  );
}
