import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Calculator, CheckCircle2, Download } from "lucide-react";
import "@/features/manual-2027/manual.css";

const PDF_URL = "/materiais/manual-de-sobrevivencia-2027.pdf";
const PDF_NAME = "Manual de Sobrevivencia 2027.pdf";
const title = "Obrigado pela compra | Manual de Sobrevivência 2027 + Simulador";

export const Route = createFileRoute("/obrigado-manual-calculadora")({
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
  component: ObrigadoCalculadora,
});


function ObrigadoCalculadora() {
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
          <div className="ty-text">
            <CheckCircle2 className="ty-check" size={46} strokeWidth={1.8} aria-hidden="true" />
            <p className="ty-kicker">Compra confirmada</p>
            <h1>Obrigado pela confiança.</h1>
            <p className="ty-lead">
              O seu Manual de Sobrevivência 2027 e o Simulador de Preço 2027 estão liberados.
            </p>
            <span className="buy-wrap">
              <a className="buy" id="ty-download" href={PDF_URL} download={PDF_NAME}>
                <Download size={24} strokeWidth={2.6} aria-hidden="true" />
                Baixar o manual em PDF
              </a>
            </span>
            <a className="buy ty-calc-btn" id="ty-calc" href="/simulador-de-preco" target="_blank" rel="noopener">
              <Calculator size={24} strokeWidth={2.4} aria-hidden="true" />
              Acessar a calculadora
              <ArrowRight size={22} strokeWidth={2.6} aria-hidden="true" />
            </a>
            <p className="ty-note">
              Salve o PDF e guarde o link da calculadora. O comprovante da compra chega no e-mail
              cadastrado.
            </p>
          </div>
          <img
            className="ty-book"
            src="/images/manual/oferta-livro.webp"
            width={520}
            height={650}
            alt="Livro Manual de Sobrevivência 2027 para Empresários"
          />
        </section>

        <p className="ty-legal">
          Conteúdo informativo, com base na legislação já aprovada. Não substitui a orientação do
          contador da sua empresa.
        </p>
      </main>
    </div>
  );
}
