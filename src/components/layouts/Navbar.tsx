import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-soft)]">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">Resolva</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          <Link href="/" className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground">Início</Link>
          <Link href="/chat" className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground">Chat IA</Link>
          <Link href="/buscar" className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground">Profissionais</Link>
          <Link href="/como-funciona" className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground">Como funciona</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">Entrar</Button>
          <Button asChild size="sm" className="bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-soft)] hover:opacity-95">
            <Link href="/chat">Descrever problema</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-[image:var(--gradient-primary)] text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-display font-bold">Resolva</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Descreva o problema. Nós encontramos quem o resolve.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Plataforma</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link href="/chat" className="hover:text-foreground">Chat IA</Link></li>
            <li><Link href="/buscar" className="hover:text-foreground">Profissionais</Link></li>
            <li><Link href="/como-funciona" className="hover:text-foreground">Como funciona</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Profissionais</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Registo gratuito</li>
            <li>Verificação</li>
            <li>Suporte</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Contacto</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>ola@resolva.pt</li>
            <li>Lisboa, Portugal</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Resolva. Todos os direitos reservados.
      </div>
    </footer>
  );
}
