import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Calculator, CalendarDays, CheckCircle2, Download, ListChecks, FileText } from "lucide-react";
import "@/features/manual-2027/manual.css";

const PDF_URL = "/materiais/manual-de-sobrevivencia-2027.pdf";
const PDF_NAME = "Manual de Sobrevivencia 2027.pdf";

// Força o download do arquivo (em vez de abrir o PDF no navegador).
// Se algo falhar, o link normal continua funcionando como reserva.
async function baixarPdf(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  try {
    const res = await fetch(PDF_URL);
    if (!res.ok) throw new Error("falha no download");
    const blob = await res.blob();
    const url = URL.createObjectURL(new Blob([blob], { type: "application/octet-stream" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = PDF_NAME;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  } catch {
    window.location.href = PDF_URL;
  }
}
const title = "Obrigado pela compra | Manual de Sobrevivência 2027";

export const Route = createFileRoute("/obrigado-manual")({
  head: () => ({
    meta: [
      { title },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#f4eee0" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&display=swap",
      },
    ],
  }),
  component: Obrigado,
});

const steps = [
  { icon: FileText, title: "Leia o que muda", text: "Comece pelo que muda na nota e no preço da sua empresa." },
  { icon: CalendarDays, title: "Siga a agenda de 90 dias", text: "Cada semana tem uma tarefa curta para fazer antes de janeiro." },
  { icon: ListChecks, title: "Use o checklist", text: "Marque o que já está pronto e o que ainda falta." },
];

function Obrigado() {
  return (
    <div className="mdsp ty">
      <header className="top">
        <div className="wrap">
          <div className="brand">
            LEONARDO FROESE
            <small>Cáliber Gestão Empresarial</small>
          </div>
          <span className="pill">Guia em PDF</span>
        </div>
      </header>

      <main className="wrap ty-main">
        <section className="ty-hero">
          <CheckCircle2 className="ty-check" size={54} strokeWidth={1.8} aria-hidden="true" />
          <p className="ty-kicker">Compra confirmada</p>
          <h1>Obrigado pela confiança.</h1>
          <p className="ty-lead">
            O seu Manual de Sobrevivência 2027 para Empresários está pronto para baixar.
          </p>

          <img
            className="ty-book"
            src="/images/manual/oferta-livro.webp"
            width={520}
            height={650}
            alt="Livro Manual de Sobrevivência 2027 para Empresários"
          />

          <span className="buy-wrap">
            <a className="buy" id="ty-download" href={PDF_URL} download={PDF_NAME} onClick={baixarPdf}>
              <Download size={24} strokeWidth={2.6} aria-hidden="true" />
              Baixar o manual em PDF
            </a>
          </span>
          <p className="ty-note">
            Salve o arquivo no celular ou no computador. O comprovante da compra chega no e-mail
            cadastrado.
          </p>
        </section>

        <section className="ty-steps" aria-label="Por onde começar">
          <h2>Por onde começar</h2>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="ty-n">{i + 1}</span>
                <s.icon size={26} strokeWidth={1.8} aria-hidden="true" />
                <div>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="ty-calc">
          <Calculator size={34} strokeWidth={1.8} aria-hidden="true" />
          <div>
            <h2>Levou também a calculadora?</h2>
            <p>O Simulador de Preço 2027 é um sistema online. Acesse por aqui.</p>
          </div>
          <a className="ty-ghost" href="/simulador-de-preco">
            Abrir o simulador
            <ArrowRight size={20} strokeWidth={2.4} aria-hidden="true" />
          </a>
        </section>

        <p className="ty-legal">
          Conteúdo informativo, com base na legislação já aprovada. Não substitui a orientação do
          contador da sua empresa.
        </p>
      </main>
    </div>
  );
}
