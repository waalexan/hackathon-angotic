import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ShieldCheck,
  Star,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Calendar,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profissionalPorId } from "@/lib/mock-data";
import { Footer, Navbar } from "@/components/layouts/Navbar";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;

  const profissional = profissionalPorId(id);

  if (!profissional) {
    return {
      title: "Profissional não encontrado",
    };
  }

  return {
    title: `${profissional.nome} — ${profissional.categoria}`,
    description: profissional.descricao,
  };
}

export default async function ProfissionalPage({
  params,
}: PageProps) {
  const { id } = await params;

  const p = profissionalPorId(id);

  if (!p) {
    notFound();
  }

  const avaliacoes = [
    {
      autor: "Carla M.",
      nota: 5,
      data: "há 2 dias",
      texto:
        "Excelente serviço. Pontual, profissional e resolveu o problema rapidamente.",
    },
    {
      autor: "João T.",
      nota: 5,
      data: "há 1 semana",
      texto:
        "Recomendo vivamente. Comunicação muito clara e preço justo.",
    },
    {
      autor: "Beatriz S.",
      nota: 4,
      data: "há 2 semanas",
      texto:
        "Trabalho bem feito. Demorou um pouco mais do que o previsto mas o resultado compensou.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className={`bg-gradient-to-br ${p.cor} h-48`} />

      <main className="mx-auto max-w-6xl px-6">
        <Link
          href="/buscar"
          className="mt-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Link>

        <div className="relative -mt-16 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-elegant)] sm:p-8">
          <div className="flex flex-col items-start gap-6 sm:flex-row">
            <div
              className={`-mt-20 grid h-28 w-28 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${p.cor} font-display text-3xl font-bold text-white shadow-xl ring-4 ring-card`}
            >
              {p.iniciais}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-3xl font-bold tracking-tight">
                  {p.nome}
                </h1>

                {p.verificado && (
                  <Badge
                    variant="outline"
                    className="border-success/30 bg-success/5 text-success"
                  >
                    <ShieldCheck className="mr-1 h-3 w-3" />
                    Verificado
                  </Badge>
                )}
              </div>

              <p className="text-muted-foreground">
                {p.categoria}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />

                  <strong>{p.avaliacao}</strong>

                  <span className="text-muted-foreground">
                    · {p.trabalhos} trabalhos
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {p.localizacao}
                </span>

                <Badge
                  variant="outline"
                  className="border-success/30 bg-success/5 text-success"
                >
                  Disponível {p.disponibilidade.toLowerCase()}
                </Badge>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:items-end">
              <div className="font-display text-2xl font-bold">
                {p.preco}
              </div>

              <Button className="w-full bg-[image:var(--gradient-primary)] text-primary-foreground sm:w-auto">
                <Calendar className="mr-2 h-4 w-4" />
                Pedir orçamento
              </Button>
            </div>
          </div>
        </div>

        <div className="my-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <Section title="Sobre">
              <p className="text-muted-foreground">
                {p.descricao}
              </p>
            </Section>

            <Section title="Serviços">
              <div className="grid gap-2 sm:grid-cols-2">
                {p.servicos.map((s: string) => (
                  <div
                    key={s}
                    className="flex items-center gap-2 rounded-lg border border-border bg-secondary/30 px-3 py-2 text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    {s}
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Certificações">
              <div className="flex flex-wrap gap-2">
                {p.certificacoes.map((c: string) => (
                  <Badge key={c} variant="outline">
                    {c}
                  </Badge>
                ))}
              </div>
            </Section>

            <Section
              title={`Avaliações (${avaliacoes.length})`}
            >
              <div className="space-y-4">
                {avaliacoes.map((a) => (
                  <div
                    key={a.autor}
                    className="rounded-xl border border-border bg-card p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">
                        {a.autor}
                      </div>

                      <div className="text-xs text-muted-foreground">
                        {a.data}
                      </div>
                    </div>

                    <div className="mt-1 flex">
                      {Array.from({ length: 5 }).map(
                        (_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < a.nota
                                ? "fill-amber-400 text-amber-400"
                                : "text-border"
                            }`}
                          />
                        )
                      )}
                    </div>

                    <p className="mt-2 text-sm text-muted-foreground">
                      {a.texto}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-4 font-semibold">
                Contacto
              </h3>

              <div className="space-y-3 text-sm">
                <a
                  href={`tel:${p.telefone}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {p.telefone}
                </a>

                <a
                  href={`mailto:${p.email}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  {p.email}
                </a>

                <a
                  href="#"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground"
                >
                  <MessageCircle className="h-4 w-4 text-primary" />
                  WhatsApp
                </a>
              </div>

              <Button className="mt-4 w-full bg-[image:var(--gradient-primary)] text-primary-foreground">
                Enviar mensagem
              </Button>
            </div>

            <div className="rounded-2xl border border-border bg-secondary/30 p-6">
              <h3 className="mb-2 font-semibold">
                Garantia Resolva
              </h3>

              <p className="text-sm text-muted-foreground">
                Profissional verificado e avaliado pela
                comunidade. Pagamento seguro e mediação em
                caso de disputa.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-3 font-display text-xl font-bold">
        {title}
      </h2>
      {children}
    </section>
  );
}