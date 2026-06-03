import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── planos atualizados com CTAs agressivos ── */
const plans = [
  {
    name: "Starter",
    price: "297",
    tag: "Ideal para começar",
    highlight: false,
    urgency: "⚡ Entrega em 5 dias úteis",
    desc: "Landing page profissional para apresentar seu negócio e começar a captar clientes hoje mesmo.",
    features: [
      "Landing page de 1 página otimizada",
      "Formulário de captação de leads",
      "Design responsivo mobile + desktop",
      "Integração com WhatsApp",
      "Domínio + hospedagem configurados",
      "1 mês de suporte gratuito",
      "SEO básico configurado",
    ],
    cta: "Começar por R$297 →",
    ctaNote: "Pagamento via PIX ou cartão",
    msg: "Olá! Tenho interesse no plano Starter da Axton Tech (R$297). Podem me enviar mais detalhes?",
  },
  {
    name: "Business",
    price: "857",
    tag: "Mais popular",
    highlight: true,
    urgency: "🔥 Últimas 2 vagas neste preço",
    desc: "Site completo com catálogo de produtos e pedidos finalizados direto pelo WhatsApp. O favorito dos nossos clientes.",
    features: [
      "Até 5 páginas personalizadas",
      "Catálogo de produtos completo",
      "Pedido direto via WhatsApp",
      "Painel de gerenciamento simples",
      "SEO avançado configurado",
      "Integração com redes sociais",
      "3 meses de suporte gratuito",
      "Hospedagem inclusa no 1º ano",
    ],
    cta: "Quero o Business agora →",
    ctaNote: "Parcelamos em até 12x",
    msg: "Olá! Quero contratar o plano Business da Axton Tech (R$557). Como podemos começar?",
  },
  {
    name: "E-commerce",
    price: "Sob consulta",
    tag: "Solução completa",
    highlight: false,
    urgency: "💰 ROI médio em 60 dias",
    desc: "Loja virtual completa com checkout, blog e gestão de pedidos. Para quem quer vender de verdade 24h por dia.",
    features: [
      "Loja virtual completa",
      "Checkout Pix + Cartão + Boleto",
      "Blog para SEO e conteúdo",
      "Painel admin completo",
      "Relatórios de venda em tempo real",
      "Suporte dedicado 6 meses",
      "Treinamento da equipe incluso",
      
    ],
    cta: "Quero falar com especialista →",
    ctaNote: "Diagnóstico gratuito — sem compromisso",
    msg: "Olá! Tenho interesse em criar um e-commerce com a Axton Tech. Podem fazer um diagnóstico gratuito?",
  },
];



const depoimentos = [
  { nome: "Carlos Henrique", cargo: "Dono – Mecânica CH Motors", stars: 5,
    texto: "Em 2 semanas com o site novo, já recebi 18 orçamentos pelo WhatsApp. Antes não tinha nenhum. Valeu cada centavo." },
  { nome: "Fernanda Oliveira", cargo: "CEO – Espaço Beleza FO", stars: 5,
    texto: "Minha loja virtual faturou R$4.400 no primeiro mês. A Axton configurou tudo, eu só precisei vender." },
  { nome: "Ricardo Mendes", cargo: "Diretor – Distribuidora RM", stars: 5,
    texto: "O sistema que desenvolveram eliminou 3 funcionários de lançamento manual. Paguei o investimento em 40 dias." },
];

/* ── card com glow magnético ── */
function PlanCard({ plan, index }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const btnRef  = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    gsap.fromTo(el,
      { opacity: 0, y: 60, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: index * 0.15, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } }
    );
  }, [index]);

  useEffect(() => {
    const card = cardRef.current, glow = glowRef.current;
    if (!card || !glow) return;
    const onMove  = (e) => { const r = card.getBoundingClientRect(); gsap.to(glow, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.4, ease: "power2.out" }); };
    const onEnter = () => { gsap.to(glow, { opacity: 1, duration: 0.3 }); gsap.to(card, { scale: 1.025, duration: 0.4, ease: "power2.out" }); };
    const onLeave = () => { gsap.to(glow, { opacity: 0, duration: 0.4 }); gsap.to(card, { scale: 1, duration: 0.5, ease: "elastic.out(1,0.5)" }); };
    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mouseleave", onLeave);
    return () => { card.removeEventListener("mousemove", onMove); card.removeEventListener("mouseenter", onEnter); card.removeEventListener("mouseleave", onLeave); };
  }, []);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const R = 80, S = 0.4;
    const onMove  = (e) => { const r = btn.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2, dx = e.clientX - cx, dy = e.clientY - cy, dist = Math.sqrt(dx*dx+dy*dy); if (dist < R) gsap.to(btn, { x: dx*S, y: dy*S, duration: 0.4, ease: "power2.out" }); };
    const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
    window.addEventListener("mousemove", onMove);
    btn.addEventListener("mouseleave", onLeave);
    return () => { window.removeEventListener("mousemove", onMove); btn.removeEventListener("mouseleave", onLeave); };
  }, []);

  const wppUrl = `https://wa.me/5585999319524?text=${encodeURIComponent(plan.msg)}`;

  return (
    <div ref={cardRef} className={`plan-card${plan.highlight ? " plan-card--highlight" : ""}`} style={{ opacity: 0 }}>
      <div ref={glowRef} className="plan-glow" />
      {plan.highlight && <div className="plan-badge">⭐ Mais popular</div>}
      <div className="plan-header">
        <span className="plan-tag">{plan.tag}</span>
        <h3 className="plan-name">{plan.name}</h3>
        <div className="plan-price">
          {plan.price !== "Sob consulta" && <span className="plan-currency">R$</span>}
          <span className="plan-amount">{plan.price}</span>
          {plan.price !== "Sob consulta" && <span className="plan-period">/único</span>}
        </div>
        <p className="plan-urgency-tag">{plan.urgency}</p>
        <p className="plan-desc">{plan.desc}</p>
      </div>
      <ul className="plan-features">
        {plan.features.map((f, i) => (
          <li key={i} className="plan-feature">
            <span className="plan-check">✓</span>{f}
          </li>
        ))}
      </ul>
      <div className="plan-footer">
        <a ref={btnRef} href={wppUrl} target="_blank" rel="noopener noreferrer"
           className={`plan-btn${plan.highlight ? " plan-btn--primary" : " plan-btn--ghost"}`}>
          {plan.cta}
        </a>
        <p className="plan-cta-note">{plan.ctaNote}</p>
      </div>
    </div>
  );
}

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

export default function Pricing() {
  return (
    <>
      {/* Planos */}
      <div className="pricing-section">
        <div className="pricing-header">
          <Reveal from="bottom">
            <p className="section-label">Nossos Planos</p>
            <h2 className="section-title">TRANSPARÊNCIA TOTAL,<br /><em className="gradient-text">SEM TAXA ESCONDIDA</em></h2>
            <p className="pricing-subtitle">
              Você sabe exatamente o que está pagando — e o que vai receber.
              Todos os planos incluem <strong>suporte dedicado</strong> durante o desenvolvimento.
            </p>
          </Reveal>
        </div>

        <Reveal from="bottom">
          <div className="urgency-banner" style={{ marginBottom: "3rem" }}>
            🔥 <strong>Oferta do mês:</strong> Todos os planos com <strong style={{ color: "#22c55e" }}>1 mês de hospedagem GRÁTIS</strong> — válido apenas para contratos fechados neste mês
          </div>
        </Reveal>

        <div className="pricing-grid">
          {plans.map((plan, i) => <PlanCard key={plan.name} plan={plan} index={i} />)}
        </div>
      </div>

      {/* Comparativo */}
      <div className="section" style={{ paddingTop: "1rem" }}>
        <Reveal from="bottom">
          <p className="section-label">Por que Axton?</p>
          <h2 className="section-title">A ESCOLHA QUE FAZ SENTIDO</h2>
          <div className="comparativo-wrapper">
            <table className="comparativo-table">
              <thead>
                <tr>
                  <th></th>
                  <th className="col-axton">🏆 Axton Tech</th>
                  <th>Freelancer</th>
                  <th>Grande Agência</th>
                </tr>
              </thead>
              <tbody>
               
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>

      {/* Depoimentos */}
      <div className="section" style={{ paddingTop: "1rem" }}>
        <Reveal from="bottom">
          <p className="section-label">Resultados reais</p>
          <h2 className="section-title">QUEM FEZ, APROVOU</h2>
        </Reveal>
        <div className="depoimentos-grid">
          {depoimentos.map((d, i) => (
            <Reveal key={i} delay={i * 120} from="bottom">
              <div className="depoimento-card">
                <div className="stars">{"⭐".repeat(d.stars)}</div>
                <p className="depoimento-texto">"{d.texto}"</p>
                <div className="depoimento-autor">
                  <strong>{d.nome}</strong>
                  <span>{d.cargo}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* CTA band */}
      <Reveal from="bottom">
        <div className="cta-band">
          <h2>CADA DIA SEM SITE É DINHEIRO PERDIDO</h2>
          <p>Comece hoje. diagnostico gratuito. Satisfação garantida.</p>
          <a href="https://wa.me/5585999319524?text=Quero+começar+meu+projeto+com+a+Axton+Tech+agora!"
             target="_blank" rel="noopener noreferrer" className="btn-primary">
            ⚡ Começar Agora — Vagas Limitadas
          </a>
        </div>
      </Reveal>
    </>
  );
}
