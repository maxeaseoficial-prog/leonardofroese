import { createFileRoute, redirect } from "@tanstack/react-router";

// Quem digitar o endereço com cedilha cai na versão sem acento.
export const Route = createFileRoute("/simulador-de-preço")({
  beforeLoad: () => {
    throw redirect({ to: "/simulador-de-preco" });
  },
});
