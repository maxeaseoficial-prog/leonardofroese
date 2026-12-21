import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  Calculator,
  Sparkles,
  Building2,
  CalendarDays,
  Check,
  Clock,
  ClipboardCheck,
  FileText,
  ListChecks,
  Lock,
  MapPin,
  Package,
  Route as RouteIcon,
  Scale,
  Store,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import "@/features/manual-2027/manual.css";

// Troque pelo link de checkout quando estiver pronto.
const CHECKOUT_URL = "https://pay.kiwify.com.br/9aJ1iHg";
// Links separados: só o livro, ou livro mais a calculadora.
const CHECKOUT_URL_BOOK = "https://pay.kiwify.com.br/9aJ1iHg";
const CHECKOUT_URL_BUNDLE = "https://pay.kiwify.com.br/AHxzYvn";
const BUTTON_LABEL = "Quero o meu";

const pageTitle = "Manual de Sobrevivência 2027 para Empresários | Leonardo Froese";
const pageDescription =
  "Passo a passo, sem juridiquês, para o dono de empresa chegar à virada da reforma tributária de 2027 sabendo o que fazer. Só com o que já está aprovado em lei.";

export const Route = createFileRoute("/manualdesobrevivencia")({
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Book",
          name: "Manual de Sobrevivência 2027 para Empresários",
          author: { "@type": "Person", name: "Leonardo Froese" },
          inLanguage: "pt-BR",
          bookFormat: "https://schema.org/EBook",
          about: "Reforma tributária brasileira de 2027: CBS, IBS, IPI e Imposto Seletivo, com passo a passo para empresários",
          description:
            "Guia em PDF, só com o que já está aprovado em lei, sobre o que muda na nota, no preço e no caixa a partir de janeiro de 2027.",
          url: "https://www.leonardofroese.com.br/manualdesobrevivencia",
        }),
      },
    ],
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/manual/banner.webp" },
      { name: "theme-color", content: "#f4eee0" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700;800&family=Inter:wght@200;300;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&display=swap",
      },
    ],
  }),
  component: ManualLanding,
});

function trackCheckout() {
  (window as Window & { fbq?: (...args: string[]) => void }).fbq?.("track", "InitiateCheckout");
}

type RevealKind = "up" | "left" | "right" | "pop" | "line" | "chart";
function rv(kind: RevealKind = "up", i = 0) {
  return { "data-reveal": kind, style: { "--i": i } as CSSProperties };
}

// Virada do ano, horário de Brasília (UTC-3, sem horário de verão).
const NEW_YEAR = Date.parse("2027-01-01T00:00:00-03:00");

function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, NEW_YEAR - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  const t = left === null ? null : Math.floor(left / 1000);
  const parts = [
    { v: t === null ? null : Math.floor(t / 86400), l: "Dias" },
    { v: t === null ? null : Math.floor((t % 86400) / 3600), l: "Horas" },
    { v: t === null ? null : Math.floor((t % 3600) / 60), l: "Min" },
    { v: t === null ? null : t % 60, l: "Seg" },
  ];
  return (
    <div className="cdbar" role="timer" aria-label="Tempo até a virada para 2027, horário de Brasília">
      <div className="cdbar-in">
        <span className="cdbar-title">
          <Clock size={18} strokeWidth={2.5} aria-hidden="true" />
          Cronômetro da taxação
        </span>
        <div className="cdbar-units">
          {parts.map((p, i) => (
            <div className="cdbar-unit" key={p.l}>
              <b>{p.v === null ? "--" : String(p.v).padStart(2, "0")}</b>
              <small>{p.l}</small>
              {i < parts.length - 1 && <i aria-hidden="true">:</i>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BuyButton({ id, href = CHECKOUT_URL, label = BUTTON_LABEL }: { id: string; href?: string; label?: string }) {
  return (
    <span className="buy-wrap">
      <a id={id} className="buy" href={href} onClick={trackCheckout} rel="noopener">
        {label}
        <ArrowRight size={24} strokeWidth={2.6} aria-hidden="true" />
      </a>
    </span>
  );
}

const pains = [
  {
    icon: FileText,
    title: "A nota fiscal muda",
    text: "Entram campos novos de CBS e IBS. Sistema desatualizado pode emitir nota que o seu cliente não consegue aproveitar.",
  },
  {
    icon: Lock,
    title: "O crédito pode travar",
    text: "O crédito agora depende de nota correta e do imposto da nota quitado. Fornecedor sem nota pode custar crédito.",
  },
  {
    icon: TrendingDown,
    title: "O preço pode perder a margem",
    text: "PIS, Cofins e IPI deixam de existir. Somar 10,4% em cima do preço é erro, e preço no achismo pode virar prejuízo.",
  },
  {
    icon: Wallet,
    title: "O caixa sente primeiro",
    text: "Sem reserva do imposto desde a venda e sem capital de giro calculado, o aperto aparece antes de o lucro aparecer.",
  },
];

const swaps = [
  { from: "PIS e Cofins", fromNote: "acabam em 1º de janeiro de 2027", to: "CBS", toNote: "alíquota padrão de 2027: 10,4%", kind: "to" },
  { from: "IPI", fromNote: "com exceções, como a Zona Franca de Manaus", to: "Alíquota zero", toNote: "não é extinto, passa a zero", kind: "zero" },
  { from: "ICMS e ISS", fromNote: "seguem como hoje em 2027 e 2028", to: "IBS", toNote: "0,1% em 2027, só de teste, e cresce até 2033", kind: "to" },
] as const;

const timeline = [
  { date: "1º jan. 2027", text: "CBS cobrada. PIS e Cofins acabam. IPI vai a zero." },
  { date: "2 fev. 2027", text: "Começa o Imposto Seletivo: cigarro, bebidas, veículos e outros." },
  { date: "2027 e 2028", text: "ICMS e ISS seguem como hoje. O IBS entra só de teste." },
  { date: "2029 a 2033", text: "ICMS e ISS saem aos poucos. Em 2033, o sistema novo está completo." },
];

const inside = [
  { icon: Scale, title: "Cada exceção do crédito, com exemplo", text: "Onde o crédito se perde e como não deixar isso acontecer na sua empresa." },
  { icon: CalendarDays, title: "O calendário de pagamento de 2027", text: "O que você paga, quando paga e como se organizar para o caixa aguentar." },
  { icon: RouteIcon, title: "Uma trilha para cada regime", text: "MEI, Simples, Lucro Presumido e Lucro Real. Você vai direto ao seu." },
  { icon: ListChecks, title: "Agenda de 90 dias", text: "O que fazer, em que ordem e com quem fica cada tarefa." },
  { icon: ClipboardCheck, title: "Checklist e perguntas para o contador", text: "Para a conversa render, em vez de virar mais uma reunião sem resposta." },
  { icon: Calculator, title: "Simulador de preços", text: "Veja o que muda na margem de cada produto antes de a virada chegar." },
];

const who = [
  { icon: Package, title: "Vende produto", text: "IPI indo a zero, NCM, crédito das compras e preço de cada item." },
  { icon: Briefcase, title: "Presta serviço", text: "ISS dando lugar ao IBS, nota de serviço e o que muda no seu caixa." },
  { icon: Store, title: "Está no Simples ou é MEI", text: "O regime Híbrido não é automático. Só está nele quem escolheu." },
];

const phaseYears = ["2027", "2028", "2029", "2030", "2031", "2032", "2033"];
const oldBars = [100, 100, 90, 80, 70, 60, 0];
const newBars = [3, 3, 10, 20, 30, 40, 100];

function PhaseChart() {
  const w = 420;
  const h = 200;
  const base = 165;
  const barW = 40;
  const gap = (w - barW * phaseYears.length) / (phaseYears.length + 1);
  const scale = 125 / 100;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Ilustração: o ICMS e o ISS diminuem aos poucos enquanto o IBS cresce de 2027 a 2033">
      <line x1="0" y1={base} x2={w} y2={base} stroke="#d8c8aa" strokeWidth="2" />
      {phaseYears.map((year, i) => {
        const x = gap + i * (barW + gap);
        const oldH = oldBars[i] * scale;
        const newH = newBars[i] * scale;
        return (
          <g key={year}>
            {oldH > 0 && <rect className="bar" style={{ "--i": i } as CSSProperties} x={x} y={base - oldH} width={barW} height={oldH} rx="4" fill="#a77a32" opacity="0.9" />}
            {newH > 0 && <rect className="bar bar-new" style={{ "--i": i } as CSSProperties} x={x} y={base - oldH - newH} width={barW} height={newH} rx="4" fill="#596b43" />}
            <text x={x + barW / 2} y={base + 22} textAnchor="middle" fontSize="14" fontWeight="700" fill="#25231f" fontFamily="Source Serif 4, Georgia, serif">
              {year}
            </text>
          </g>
        );
      })}
      <g fontFamily="Source Serif 4, Georgia, serif" fontSize="14" fill="#25231f">
        <rect x="8" y="6" width="14" height="14" rx="3" fill="#a77a32" />
        <text x="28" y="18">ICMS e ISS</text>
        <rect x="110" y="6" width="14" height="14" rx="3" fill="#596b43" />
        <text x="130" y="18">IBS</text>
      </g>
    </svg>
  );
}

function formatCount(value: number, pre: string, suf: string) {
  return `${pre}${Math.round(value)}${suf}`;
}

function ManualLanding() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counters = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
    const runCount = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const pre = el.dataset.pre ?? "";
      const suf = el.dataset.suf ?? "";
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = formatCount(target * eased, pre, suf);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    let io: IntersectionObserver | undefined;
    if (!reduced) {
      root.classList.add("is-ready");
      counters.forEach((el) => {
        el.textContent = formatCount(0, el.dataset.pre ?? "", el.dataset.suf ?? "");
      });
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.classList.add("is-in");
            if (el.dataset.count) runCount(el);
            io?.unobserve(el);
          });
        },
        { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
      );
      root.querySelectorAll("[data-reveal], [data-count]").forEach((el) => io?.observe(el));
    }

    // Botão fixo no celular: aparece depois do primeiro botão e some perto do último.
    const hero = root.querySelector("#buy-hero");
    const final = root.querySelector("#buy-final");
    const offers = ["#buy-book", "#buy-bundle"].map((q) => root.querySelector(q));
    const offerSeen = new Set<string>();
    const visible = { hero: true, final: false, offers: 0 };
    const update = () => setShowSticky(!visible.hero && !visible.final && visible.offers === 0);
    const sticky = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === hero) visible.hero = entry.isIntersecting || entry.boundingClientRect.top > 0;
        if (entry.target === final) visible.final = entry.isIntersecting;
        if (offers.includes(entry.target)) {
          if (entry.isIntersecting) offerSeen.add(entry.target.id);
          else offerSeen.delete(entry.target.id);
          visible.offers = offerSeen.size;
        }
      });
      update();
    });
    if (hero) sticky.observe(hero);
    if (final) sticky.observe(final);
    offers.forEach((o) => o && sticky.observe(o));

    return () => {
      io?.disconnect();
      sticky.disconnect();
    };
  }, []);

  return (
    <div className="mdsp" ref={rootRef}>
      <Countdown />
      <header className="top">
        <div className="wrap">
          <div className="brand">
            LEONARDO FROESE
            <small>Cáliber Gestão Empresarial</small>
          </div>
          <span className="pill">Guia em PDF</span>
        </div>
      </header>

      <main>
        <div className="wrap banner-wrap">
          <div className="banner" {...rv("pop", 0)}>
            <picture>
              <img
                src="/images/manual/banner.webp"
                alt="Manual de Sobrevivência 2027 para Empresários: o passo a passo para se preparar para a reforma tributária, por Leonardo Froese"
                width={1600}
                height={554}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
        </div>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <div>
              <span className="kicker" {...rv("up", 0)}>Reforma tributária · 1º de janeiro de 2027</span>
              <h1 id="hero-title" {...rv("up", 1)}>
                Em janeiro, o seu imposto muda. <em>O seu preço e o seu caixa vão sentir.</em>
              </h1>
              <p className="lead" {...rv("up", 2)}>
                O Manual de Sobrevivência 2027 é o passo a passo, sem juridiquês, para o dono de empresa chegar à virada
                sabendo o que fazer. Só com o que já está aprovado em lei.
              </p>
              <div {...rv("up", 3)}><BuyButton id="buy-hero" /></div>
              <ul className="facts" {...rv("up", 4)}>
                <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Linguagem de empresário</li>
                <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Trilha para cada regime</li>
                <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Simulador de preços</li>
              </ul>
            </div>
            <div className="book" {...rv("pop", 2)}>
              <picture>
                <source media="(min-width: 901px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
                <img
                  src="/images/manual/livro-em-pe.webp"
                  alt="Capa do livro Manual de Sobrevivência 2027 para Empresários, de Leonardo Froese"
                  width={720}
                  height={1080}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
        </section>

        <section className="pain" aria-labelledby="pain-title">
          <div className="wrap">
            <span className="kicker" {...rv("up", 0)}>O que tira o sono do dono</span>
            <h2 id="pain-title" {...rv("up", 1)}>
              Quatro pontos onde a virada de 2027 <em>pode custar caro.</em>
            </h2>
            <p className="intro">
              A reforma não é um problema só do contador. Ela chega na nota que o seu sistema emite, no preço que você
              cobra e no dinheiro que sobra no fim do mês.
            </p>
            <div className="pain-grid">
              {pains.map(({ icon: Icon, title, text }, i) => (
                <article className="pain-card" key={title} {...rv("up", i)}>
                  <div className="ico"><Icon size={26} strokeWidth={2} aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <p className="punch" {...rv("up", 0)}>
              O pior é descobrir isso <em>quando o caixa já apertou.</em>
            </p>
          </div>
        </section>

        <section className="sec" aria-labelledby="map-title">
          <div className="wrap">
            <span className="kicker">O mapa da mudança</span>
            <h2 id="map-title">O que sai, o que entra e quando.</h2>
            <p className="intro">
              <strong>10,4% não é redução de imposto.</strong> A alíquota foi calculada para arrecadar o que PIS, Cofins e
              IPI arrecadavam. O que você paga de verdade depende do seu regime, do seu produto e dos créditos das suas
              compras.
            </p>

            <div className="swap">
              {swaps.map((row, i) => (
                <div className="swap-row" key={row.from}>
                  <div className="swap-box" {...rv("left", i)}>
                    {row.from}
                    <small>{row.fromNote}</small>
                  </div>
                  <div className="swap-arrow" aria-hidden="true"><ArrowRight size={32} strokeWidth={2.6} /></div>
                  <div className={`swap-box ${row.kind}`} {...rv("right", i)}>
                    {row.to}
                    <small>{row.toNote}</small>
                  </div>
                </div>
              ))}
            </div>

            <ol className="timeline" {...rv("line", 0)}>
              {timeline.map((item, i) => (
                <li key={item.date} {...rv("pop", i)}>
                  <b>{item.date}</b>
                  <span>{item.text}</span>
                </li>
              ))}
            </ol>

          </div>
        </section>

        <section className="sec map-b" aria-labelledby="phase-title">
          <div className="wrap map-b-grid">
            <div className="map-b-text">
              <span className="kicker">Como a troca acontece</span>
              <h2 id="phase-title">A troca de ICMS e ISS pelo IBS é gradual.</h2>
              <p className="intro">Ilustração do sentido da mudança, sem valores. Cada ano pesa um pouco menos de um e um pouco mais do outro.</p>
              <div className="mid-cta" {...rv("pop", 0)}>
                <p>Chegue a janeiro sabendo o que fazer, passo a passo.</p>
                <BuyButton id="buy-mid" />
                <span className="buy-note"><Check size={18} strokeWidth={3} aria-hidden="true" /> Guia em PDF</span>
              </div>
            </div>
            <div className="phase" {...rv("chart", 0)}>
              <PhaseChart />
            </div>
          </div>
        </section>

        <section className="sec dark" aria-labelledby="inside-title">
          <div className="wrap inside">
            <div className="shot" {...rv("left", 0)}>
              <img
                src="/images/manual/livro-em-pe.webp"
                alt="Livro Manual de Sobrevivência 2027 para Empresários, de Leonardo Froese"
                width={720}
                height={1080}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <span className="kicker">O que vem dentro</span>
              <h2 id="inside-title">Do que mudou ao que você faz na <span style={{ whiteSpace: "nowrap" }}>segunda-feira.</span></h2>
              <ul className="items" style={{ marginTop: 28 }}>
                {inside.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} {...rv("right", i)}>
                    <div className="ico"><Icon size={24} strokeWidth={2} aria-hidden="true" /></div>
                    <div>
                      <b>{title}</b>
                      <span>{text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="sec calc" aria-labelledby="calc-title">
          <div className="wrap">
            <div className="calc-head">
              <div className="calc-art" {...rv("pop", 0)}>
                <span className="calc-glow" aria-hidden="true" />
                <img
                  src="/images/manual/calculadora.webp"
                  alt="Calculadora Simulador de preço 2027"
                  width={640}
                  height={698}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div {...rv("up", 1)}>
                <span className="kicker">Calculadora de preço 2027</span>
                <h2 id="calc-title">Descubra quanto a virada muda a margem de cada produto.</h2>
                <p>
                  É um sistema online que faz a conta por você. Você escolhe o regime da empresa, o que vende e de
                  quem compra, digita o preço e o custo, e ela mostra a margem de hoje, a margem em 2027 e o preço
                  para manter o lucro.
                </p>
                <ul className="calc-list">
                  <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Funciona para Simples, Presumido e Real</li>
                  <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Compara hoje e 2027, linha por linha</li>
                  <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Tem passo a passo dentro do sistema</li>
                </ul>
              </div>
            </div>

          </div>
        </section>

        <section className="sec offers-sec" aria-labelledby="offers-title">
          <div className="wrap">
            <span className="kicker">Escolha como levar</span>
            <h2 id="offers-title">Só o livro, ou o livro com a calculadora.</h2>
            <div className="offers">
              <div className="offer" {...rv("up", 0)}>
                <img className="offer-img" src="/images/manual/oferta-livro.webp" alt="Livro Manual de Sobrevivência 2027 para Empresários" width={520} height={650} loading="lazy" decoding="async" />
                <h3>Só o livro</h3>
                <p>O guia completo em PDF, com o passo a passo, o calendário e o checklist.</p>
                <BuyButton id="buy-book" href={CHECKOUT_URL_BOOK} label="Quero só o livro" />
              </div>
              <div className="offer best" {...rv("up", 1)}>
                <span className="offer-badge"><Sparkles size={15} strokeWidth={2.6} aria-hidden="true" /> Mais completo</span>
                <img className="offer-img" src="/images/manual/oferta-livro-calculadora.webp" alt="Livro Manual de Sobrevivência 2027 com a calculadora Simulador de preço" width={680} height={700} loading="lazy" decoding="async" />
                <h3>Livro + calculadora</h3>
                <p>O guia em PDF e o sistema da calculadora para aplicar a teoria nos seus produtos.</p>
                <BuyButton id="buy-bundle" href={CHECKOUT_URL_BUNDLE} label="Quero o livro e a calculadora" />
              </div>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="who-title">
          <div className="wrap">
            <span className="kicker">Para quem é</span>
            <h2 id="who-title">Feito para quem toca a empresa, não para quem estuda tributo.</h2>
            <div className="who" style={{ marginTop: 36 }}>
              {who.map(({ icon: Icon, title, text }, i) => (
                <article className="who-card" key={title} {...rv("up", i)}>
                  <div className="ico"><Icon size={24} strokeWidth={2} aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec dark" aria-labelledby="author-title">
          <div className="wrap author">
            <div className="photo" {...rv("left", 0)}>
              <img
                src="/images/manual/leonardo-cut.webp"
                alt="Leonardo Froese, empresário e fundador da Cáliber"
                width={865}
                height={926}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="bio">
              <span className="kicker">Quem escreveu</span>
              <h2 id="author-title">Leonardo Froese</h2>
              <p className="lead">
                Empresário e fundador da <strong>Cáliber</strong>, empresa de controladoria estratégica e estruturação de
                negócios. Não é consultor: entra na empresa, fecha o mês junto com o time e responde pelo número.
              </p>
              <blockquote>
                <span className="qmark" aria-hidden="true">“</span>
                Dono não quer manual, sistema nem gente treinada. Dono quer resultado. O resto é meio.
              </blockquote>
              <div className="stats">
                <div className="stat" {...rv("pop", 0)}>
                  <span className="stat-ico"><Building2 size={22} strokeWidth={2.2} aria-hidden="true" /></span>
                  <b data-count="450" data-suf="+">450+</b>
                  <span>empresas estruturadas na prática</span>
                </div>
                <div className="stat" {...rv("pop", 1)}>
                  <span className="stat-ico"><MapPin size={22} strokeWidth={2.2} aria-hidden="true" /></span>
                  <b data-count="10">10</b>
                  <span>estados atendidos</span>
                </div>
                <div className="stat" {...rv("pop", 2)}>
                  <span className="stat-ico"><TrendingUp size={22} strokeWidth={2.2} aria-hidden="true" /></span>
                  <b data-count="100" data-pre="R$ " data-suf=" mi+">R$ 100 mi+</b>
                  <span>de lucro gerado</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="final" aria-labelledby="final-title">
          <div className="wrap">
            <div className="box" {...rv("pop", 0)}>
              <span className="kicker">Antes da virada</span>
              <h2 id="final-title">
                Chegue a janeiro com o plano pronto, <em>e não com a surpresa na nota.</em>
              </h2>
              <p>
                Em linguagem de empresário, só com o que já está em lei, e com o que fazer em cada passo.
              </p>
              <BuyButton id="buy-final" />
              <p className="buy-note"><Check size={18} strokeWidth={3} aria-hidden="true" /> Guia em PDF</p>
            </div>
          </div>
        </section>
      </main>

      <div className={`sticky-cta${showSticky ? " on" : ""}`} aria-hidden={!showSticky}>
        <a className="buy" href={CHECKOUT_URL} onClick={trackCheckout} rel="noopener" tabIndex={showSticky ? 0 : -1}>
          {BUTTON_LABEL}
          <ArrowRight size={22} strokeWidth={2.6} aria-hidden="true" />
        </a>
      </div>

      <footer className="legal">
        <div className="wrap">
          <p>Material informativo, com situação em 18/12/2026. Não substitui a análise do seu contador sobre o seu caso.</p>
          <p>Base: Emenda Constitucional 132/2023, Lei Complementar 214/2025 e Resolução do Senado 61/2026.</p>
          <p>© Leonardo Froese · Cáliber Gestão Empresarial</p>
        </div>
      </footer>
    </div>
  );
}
