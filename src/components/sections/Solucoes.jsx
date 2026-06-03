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

const wpp = (msg) => `https://wa.me/5585999319524?text=${encodeURIComponent(msg)}`;

const solucoes = [
  {
    icon: "🌐", title: "Sites Profissionais", tag: "MAIS VENDIDO", highlight: true,
    urgency: "⚡ 3 vagas disponíveis este mês",
    pitch: "Cada dia sem site profissional é dinheiro saindo pelo ralo. Seus concorrentes já estão online — e seus clientes estão te procurando agora.",
    bullets: ["Landing Page que converte visitante em cliente","Carregamento em menos de 2 segundos","100% responsivo para celular","SEO configurado para aparecer no Google","Integração direta com WhatsApp","Entrega em até 7 dias úteis"],
    cta: "Quero meu site agora →", msg: "Olá! Quero um site profissional pela Axton Tech. Podem me enviar mais informações?",
  },
  {
    icon: "🛒", title: "E-commerce Completo", tag: "ALTA DEMANDA", highlight: false,
    urgency: "🔥 Loja pronta para vender em 15 dias",
    pitch: "O Brasil tem mais de 87 milhões de compradores online. Sua loja física fecha às 18h — sua loja virtual vende 24 horas por dia, 7 dias por semana.",
    bullets: ["Checkout com Pix, cartão e boleto","Painel admin completo sem precisar de TI","Integração com Correios e transportadoras","Sistema de cupom e promoções","Relatórios de venda em tempo real","Migração gratuita do catálogo atual"],
    cta: "Quero minha loja online →", msg: "Olá! Tenho interesse em criar um e-commerce com a Axton Tech. Podem me passar mais detalhes?",
  },
  {
    icon: "⚙️", title: "Sistemas Empresariais", tag: "ROI GARANTIDO", highlight: false,
    urgency: "💰 Economize R$8k/mês em retrabalho",
    pitch: "Planilha no Excel, WhatsApp como CRM, anotações no papel — isso custa caro. Um sistema sob medida paga o investimento em menos de 90 dias.",
    bullets: ["Diagnóstico gratuito dos seus processos","Automação de tarefas repetitivas","Controle de estoque e pedidos","Dashboard com dados em tempo real","Acesso pelo celular de qualquer lugar","Treinamento da equipe incluso"],
    cta: "Quero automatizar meu negócio →", msg: "Olá! Preciso de um sistema personalizado para minha empresa. Quando podemos conversar?",
  },
  {
    icon: "🔧", title: "Manutenção & Suporte", tag: "SUPORTE 24/7", highlight: false,
    urgency: "🚨 Site parado = cliente perdido",
    pitch: "Um site lento perde 53% dos visitantes. Um site fora do ar pode custar milhares em vendas. A gente garante que isso não acontece com você.",
    bullets: ["Monitoramento 24/7 com alertas imediatos","Backup diário automático","Atualizações de segurança incluídas","Tempo de resposta em até 2 horas","Otimização de velocidade mensal","Relatório mensal de performance"],
    cta: "Proteger meu site agora →", msg: "Olá! Preciso de manutenção e suporte para meu site. Podem me ajudar?",
  },
];

export default function Solucoes() {
  return (
    <div style={{ paddingBottom: "2rem" }}>
      {/* Section header */}
      <div className="section" style={{ paddingBottom: "2rem" }}>
        <Reveal from="bottom">
          <p className="section-label">Nossas Soluções</p>
          <h2 className="section-title">SEU NEGÓCIO MERECE<br /><em className="gradient-text">TECNOLOGIA DE VERDADE</em></h2>
          <p style={{ color: "var(--muted)", maxWidth: 560, lineHeight: 1.7, fontSize: "0.95rem" }}>
            Pare de perder clientes para concorrentes com presença digital mais forte. A Axton Tech entrega resultado, não desculpa.
          </p>
        </Reveal>
      </div>

      <Reveal from="bottom">
        <div className="urgency-banner">
          ⚠️ <strong>Atenção:</strong> Aceitamos apenas <strong>12 projetos por mês</strong> para garantir qualidade máxima.
          Restam <strong style={{ color: "var(--accent)" }}>4 vagas</strong> para este mês.
        </div>
      </Reveal>

      <div className="solucoes-grid">
        {solucoes.map((s, i) => (
          <Reveal key={s.title} delay={i * 100} from="bottom">
            <div className={`solucao-card${s.highlight ? " solucao-card--hot" : ""}`}>
              {s.tag && <span className="solucao-tag">{s.tag}</span>}
              <div className="solucao-icon">{s.icon}</div>
              <h2 className="solucao-title">{s.title}</h2>
              <p className="solucao-urgency">{s.urgency}</p>
              <p className="solucao-pitch">{s.pitch}</p>
              <ul className="solucao-bullets">
                {s.bullets.map((b, j) => <li key={j}><span className="check">✓</span>{b}</li>)}
              </ul>
              <a href={wpp(s.msg)} target="_blank" rel="noopener noreferrer"
                 className={`solucao-btn${s.highlight ? " solucao-btn--primary" : ""}`}>
                {s.cta}
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal from="bottom">
        <div className="garantia-box">
          <div className="garantia-icon">🛡️</div>
          <div>
            <h3>Garantia de Satisfação Total</h3>
            <p>Se não ficar satisfeito com o resultado, a gente refaz sem custo adicional. Você não paga por algo que não ama.</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
