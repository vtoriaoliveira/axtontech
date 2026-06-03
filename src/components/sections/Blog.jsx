import { useRef, useState, useEffect } from "react";
import { posts } from "../../data/blogPosts";
import BlogModal from "../BlogModal";

function Reveal({ children, delay = 0, from = "bottom" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const origins = { bottom: "translateY(50px)", left: "translateX(-50px)" };
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : (origins[from] || origins.bottom),
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

export default function Blog() {
  const [filtro, setFiltro]       = useState("TODOS");
  const [postAberto, setPostAberto] = useState(null);

  const categorias = ["TODOS", ...new Set(posts.map(p => p.categoria))];
  const filtrados  = filtro === "TODOS" ? posts : posts.filter(p => p.categoria === filtro);

  return (
    <>
      {/* Modal de leitura */}
      {postAberto && (
        <BlogModal post={postAberto} onClose={() => setPostAberto(null)} />
      )}

      <div className="section" style={{ paddingBottom: "2rem" }}>
        <Reveal from="bottom">
          <p className="section-label">Blog Axton Tech</p>
          <h2 className="section-title">CONHECIMENTO QUE<br /><em className="gradient-text">GERA RESULTADO</em></h2>
          <p style={{ color: "var(--muted)", maxWidth: 520, lineHeight: 1.7, fontSize: "0.95rem" }}>
            Dicas práticas de tecnologia, marketing digital e vendas para quem quer mais do que um site bonito — quer resultado de verdade.
          </p>
        </Reveal>
      </div>

      {/* Lead magnet */}
      <Reveal from="bottom">
        <div className="lead-magnet">
          <div className="lead-magnet-content">
            <span className="lead-magnet-tag">🎁 GRÁTIS</span>
            <h3>Checklist: 20 pontos para um site que vende</h3>
            <p>Baixe agora e descubra o que seu site está perdendo</p>
          </div>
          <a href="https://wa.me/5585999319524?text=Quero+o+checklist+gratuito+dos+20+pontos+para+site+que+vende!"
             target="_blank" rel="noopener noreferrer"
             className="btn-primary" style={{ whiteSpace: "nowrap", textDecoration: "none" }}>
            Quero o Checklist Grátis →
          </a>
        </div>
      </Reveal>

      {/* Filtros */}
      <Reveal from="bottom">
        <div className="blog-filtros">
          {categorias.map(c => (
            <button key={c} onClick={() => setFiltro(c)}
              className={`blog-filtro-btn${filtro === c ? " active" : ""}`}>
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Posts */}
      <div className="blog-grid">
        {filtrados.map((p, i) => (
          <Reveal key={p.id} delay={i * 80} from="bottom">
            <div
              className={`blog-card${p.hot ? " blog-card--hot" : ""}`}
              onClick={() => setPostAberto(p)}
              style={{ cursor: "pointer" }}
            >
              {p.hot && <span className="blog-hot-tag">🔥 Em alta</span>}
              <div className="blog-emoji">{p.emoji}</div>
              <span className="blog-categoria">{p.categoria}</span>
              <h3 className="blog-titulo">{p.titulo}</h3>
              <p className="blog-resumo">{p.resumo}</p>
              <div className="blog-footer">
                <span className="blog-tempo">⏱️ {p.tempo} de leitura</span>
                <button className="blog-ler-btn" onClick={(e) => { e.stopPropagation(); setPostAberto(p); }}>
                  Ler agora →
                </button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Newsletter CTA */}
      <Reveal from="bottom">
        <div className="cta-band" style={{ marginTop: "2rem" }}>
          <h2>RECEBA DICAS QUE REALMENTE AJUDAM</h2>
          <p>Todo domingo: 1 dica prática para crescer online. Sem spam. Cancele quando quiser.</p>
          <a href="https://wa.me/5585999319524?text=Quero+receber+dicas+semanais+da+Axton+Tech!"
             target="_blank" rel="noopener noreferrer" className="btn-primary">
            📩 Quero receber as dicas — É GRÁTIS
          </a>
        </div>
      </Reveal>
    </>
  );
}
