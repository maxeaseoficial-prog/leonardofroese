import { createFileRoute } from "@tanstack/react-router";

const title = "Simulador de preço 2027 | Leonardo Froese";
const description =
  "Simulador de preço por produto para a reforma tributária de 2027. Escolha o regime da empresa e veja a margem hoje e com CBS e IBS em 2027.";

export const Route = createFileRoute("/simulador-de-preco")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/manual/banner.webp" },
    ],
    links: [{ rel: "canonical", href: "https://www.leonardofroese.com.br/simulador-de-preco" }],
  }),
  component: SimuladorPage,
});

function SimuladorPage() {
  return (
    <>
      <iframe
        title="Simulador de preço 2027"
        src="/simulador-de-preco.html"
        style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0, background: "#E6DAC2" }}
      />
      <noscript>
        <a href="/simulador-de-preco.html">Abrir o simulador de preço 2027</a>
      </noscript>
    </>
  );
}
