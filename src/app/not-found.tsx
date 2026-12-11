import Link from "next/link";
import { Header } from "@/components/formily/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="conteudo" className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-fm-indigo md:text-4xl">Página não encontrada</h1>
        <p className="text-fm-muted">O endereço que você tentou abrir não existe ou foi movido.</p>
        <Link href="/" className="btn-primary inline-flex min-h-11 items-center rounded-full px-6 font-bold">
          Voltar para o início
        </Link>
      </main>
    </>
  );
}
