"use client"

import { ArrowRight, Sparkles, ShieldCheck, MessageSquareText, Search, Star, CheckCircle2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { categorias, profissionais } from "@/lib/mock-data";

import hero from "@/assets/hero.jpg";
import { Footer, Navbar } from "@/components/layouts/Navbar";
import { CategoriaIcone } from "@/components/layouts/CategoriaIcone";
import Link from "next/link";
import { ChatDemo } from "@/components/layouts/ChatDemo";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Stats />
      <Categorias />
      <ComoFunciona />
      <Profissionais />
      <CTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, var(--primary) 0%, transparent 40%), radial-gradient(circle at 80% 60%, var(--primary-glow) 0%, transparent 40%)",
        }}
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <Badge variant="outline" className="mb-5 border-primary/30 bg-primary/5 text-primary">
            <Sparkles className="mr-1.5 h-3 w-3" /> IA que entende o seu problema
          </Badge>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Descreva o problema.<br />
            <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
              Nós encontramos quem o resolve.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Não precisa de saber se precisa de um canalizador, eletricista ou técnico.
            Diga-nos o que se passa — a nossa IA identifica o profissional certo perto de si.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)] hover:opacity-95">
              <Link href="/chat">
                Descrever o problema <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/buscar">
                <Search className="mr-1.5 h-4 w-4" /> Ver profissionais
              </Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-success" /> Profissionais verificados</span>
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-amber-500" /> Avaliados pela comunidade</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-[image:var(--gradient-primary)] opacity-20 blur-3xl" />
          <ChatDemo compact />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { v: "12k+", l: "Problemas resolvidos" },
    { v: "850+", l: "Profissionais ativos" },
    { v: "4.9", l: "Avaliação média" },
    { v: "< 2h", l: "Tempo médio de resposta" },
  ];
  return (
    <section className="border-y border-border bg-secondary/30">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
        {items.map((i) => (
          <div key={i.l} className="text-center">
            <div className="font-display text-3xl font-bold text-foreground sm:text-4xl">{i.v}</div>
            <div className="mt-1 text-sm text-muted-foreground">{i.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Categorias() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Já sabe o que procura?</h2>
          <p className="mt-2 max-w-xl text-muted-foreground">Explore profissionais por categoria.</p>
        </div>
        <Button asChild variant="ghost">
          <Link href="/buscar">Ver tudo <ArrowRight className="ml-1 h-4 w-4" /></Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {categorias.map((c) => (
          <Link
            key={c.slug}
            href={`/buscar?categoria=${c.slug}`}
            className="group rounded-xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-soft)]"
          >
            <div className="mb-3 grid h-11 w-11 place-items-center rounded-lg bg-accent text-primary transition group-hover:bg-[image:var(--gradient-primary)] group-hover:text-primary-foreground">
              <CategoriaIcone nome={c.icone} className="h-5 w-5" />
            </div>
            <div className="font-semibold">{c.nome}</div>
            <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.descricao}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ComoFunciona() {
  const steps = [
    { icon: MessageSquareText, t: "1. Descreva o problema", d: "Escreva em linguagem natural ou envie uma foto. Sem jargões técnicos." },
    { icon: Sparkles, t: "2. A IA analisa", d: "Identificamos a categoria, urgência e o tipo de profissional adequado." },
    { icon: CheckCircle2, t: "3. Contrate", d: "Veja profissionais verificados, peça orçamento e agende em minutos." },
  ];
  return (
    <section className="bg-secondary/30 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Como funciona</h2>
          <p className="mt-2 text-muted-foreground">Três passos. Sem complicações. Sem chamadas perdidas.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.t} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Profissionais() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Profissionais em destaque</h2>
          <p className="mt-2 text-muted-foreground">Os mais bem avaliados desta semana.</p>
        </div>
        <Button asChild variant="ghost"><Link href="/buscar">Ver tudo <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {profissionais.slice(0, 6).map((p) => (
          <Link
            key={p.id}
            href={`/profissional/${p.id}`}
            className="group rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-elegant)]"
          >
            <div className="flex items-start gap-4">
              <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${p.cor} font-display text-lg font-bold text-white shadow-md`}>
                {p.iniciais}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <div className="truncate font-semibold group-hover:text-primary">{p.nome}</div>
                  {p.verificado && <ShieldCheck className="h-4 w-4 text-success" />}
                </div>
                <div className="text-sm text-muted-foreground">{p.categoria}</div>
                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-medium text-foreground">{p.avaliacao}</span>
                  <span>· {p.trabalhos} trabalhos</span>
                </div>
              </div>
            </div>
            <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">{p.descricao}</p>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
              <span className="inline-flex items-center gap-1 text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {p.localizacao}</span>
              <span className="font-semibold text-foreground">{p.preco}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-10 text-white shadow-[var(--shadow-elegant)] sm:p-14">
        <img src={hero.src} alt="" className="absolute right-0 top-0 hidden h-full w-1/2 object-cover opacity-30 mix-blend-luminosity lg:block" width={1280} height={960} />
        <div className="relative max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Tem um problema agora?
          </h2>
          <p className="mt-3 text-white/80">
            Descreva-o em segundos. A nossa IA encontra os profissionais certos perto de si.
          </p>
          <Button asChild size="lg" className="mt-6 bg-white text-primary hover:bg-white/90">
            <Link href="/chat">Começar agora <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
