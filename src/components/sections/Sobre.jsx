import { useRef, useState, useEffect } from "react";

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
  const origins = { bottom: "translateY(50px)", left: "translateX(-50px)", right: "translateX(50px)" };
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

const valores = [
  { icon: "⚡", title: "Velocidade", desc: "Entregamos em dias, não meses. Seu negócio não pode esperar." },
  { icon: "🎯", title: "Resultado",  desc: "Código bonito que não converte não serve. Foco em vendas e resultados reais." },
  { icon: "🤝", title: "Transparência", desc: "Você sabe exatamente o que está pagando e o que vai receber. Sem surpresas." },
  { icon: "🔒", title: "Confiança",  desc: "5 anos de mercado. 200+ projetos entregues. Nossa reputação é nossa maior garantia." },
];

const timeline = [
  { ano: "2022", evento: "Fundação da Axton Tech com foco somente em sites" },
  { ano: "2023", evento: "Expansão para e-commerce juntamente com o marketing para as empresas" },
  { ano: "2024", evento: "Lançamento de sistemas web para empresas e gerenciamento" },
  { ano: "2025", evento: "200+ projetos entregues e 98% de satisfação dos clientes" },
 
];

const stats = [
  { n: "200+", l: "Projetos entregues" },
  { n: "98%",  l: "Clientes satisfeitos" },
  { n: "04+",  l: "Anos de mercado" },
  { n: "20+",  l: "Especialistas" },
];

export default function Sobre() {
  return (
    <>
      {/* Header */}
      <div className="section" style={{ paddingBottom: "2rem" }}>
        <Reveal from="bottom">
          <p className="section-label">Nossa História</p>
          <h2 className="section-title">04 ANOS FAZENDO<br /><em className="gradient-text">NEGÓCIOS CRESCEREM</em></h2>
          <p style={{ color: "var(--muted)", maxWidth: 560, lineHeight: 1.7, fontSize: "0.95rem" }}>
            Não somos uma startup de garagem nem uma grande corporação fria. Somos especialistas apaixonados que tratam seu negócio como se fosse o nosso.
          </p>
        </Reveal>
      </div>

      {/* Missão + Stats */}
      <div className="section" style={{ paddingTop: "1rem" }}>
        <div className="sobre-missao">
          <Reveal from="left">
            <div className="missao-text">
              <p className="section-label">Nossa Missão</p>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", letterSpacing: "0.05em", marginBottom: "1.2rem" }}>
                Por que existimos
              </h3>
              <p className="missao-corpo">
                Vimos durante anos empresas incríveis fracassarem online por falta de presença digital adequada. Empreendedores pagando caro por sites que não convertiam, sistemas que travavam e agências que sumiam após a entrega.
              </p>
              <p className="missao-corpo" style={{ marginTop: "1rem" }}>
                A Axton Tech nasceu para mudar isso. Acreditamos que toda empresa merece tecnologia que realmente funciona e resultados que aparecem na conta bancária.
              </p>
              <a href="https://wa.me/558599919524?text=Olá!+Quero+conhecer+melhor+a+Axton+Tech"
                 target="_blank" rel="noopener noreferrer"
                 className="btn-primary" style={{ marginTop: "2rem", display: "inline-block", textDecoration: "none" }}>
                💬 Conversar com a equipe
              </a>
            </div>
          </Reveal>
          <Reveal from="right" delay={200}>
            <div className="missao-stats">
              {stats.map(({ n, l }) => (
                <div key={l} className="missao-stat">
                  <span className="stat-number">{n}</span>
                  <span className="stat-label">{l}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Valores */}
      <div className="section" style={{ paddingTop: "2rem" }}>
        <Reveal from="bottom">
          <p className="section-label">O que nos guia</p>
          <h2 className="section-title">NOSSOS VALORES</h2>
        </Reveal>
        <div className="cards">
          {valores.map((v, i) => (
            <Reveal key={v.title} delay={i * 100} from="bottom">
              <div className="card">
                <span className="card-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="section" style={{ paddingTop: "2rem" }}>
        <Reveal from="bottom">
          <p className="section-label">Nossa trajetória</p>
          <h2 className="section-title">DE ONDE VIEMOS</h2>
        </Reveal>
        <div className="timeline">
          {timeline.map((t, i) => (
            <Reveal key={t.ano} delay={i * 80} from="left">
              <div className="timeline-item">
                <div className="timeline-ano">{t.ano}</div>
                <div className="timeline-linha" />
                <div className="timeline-evento">{t.evento}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Reveal from="bottom">
        <div className="cta-band">
          <h2>PRONTO PARA SER NOSSO PRÓXIMO CASO DE SUCESSO?</h2>
          <p>Junte-se aos 200+ clientes que transformaram seus negócios com a Axton Tech.</p>
          <a href="https://wa.me/5585999319524?text=Olá!+Quero+começar+meu+projeto+com+a+Axton+Tech"
             target="_blank" rel="noopener noreferrer" className="btn-primary">
            🚀 Quero fazer parte disso
          </a>
        </div>
      </Reveal>
    </>
  );
}
