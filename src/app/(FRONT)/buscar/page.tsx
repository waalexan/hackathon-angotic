"use client"
import { useState, useMemo } from "react";
import { Search, ShieldCheck, Star, MapPin, SlidersHorizontal, ExpandIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categorias, profissionais } from "@/lib/mock-data";
import { z } from "zod";
import { Footer, Navbar } from "@/components/layouts/Navbar";
import { CategoriaIcone } from "@/components/layouts/CategoriaIcone";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

const searchSchema = z.object({
    categoria: z.string().optional(),
    q: z.string().optional(),
});

export default function BuscarPage() {
    const parms = useSearchParams();
    const categoria = parms.get("q");
    const q = parms.get("categoria");
    const router = useRouter()
    const [query, setQuery] = useState(q ?? "");

    const filtrados = useMemo(() => {
        return profissionais.filter((p) => {
            if (categoria && p.categoriaSlug !== categoria) return false;
            if (query) {
                const t = query.toLowerCase();
                return p.nome.toLowerCase().includes(t) || p.categoria.toLowerCase().includes(t) || p.descricao.toLowerCase().includes(t);
            }
            return true;
        });
    }, [categoria, query]);

    const catAtiva = categorias.find((c) => c.slug === categoria);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="mx-auto max-w-7xl px-6 py-10">
                <div className="mb-8">
                    <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                        {catAtiva ? catAtiva.nome : "Encontre o profissional certo"}
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        {catAtiva ? catAtiva.descricao : "Profissionais verificados em todo o país."}
                    </p>
                </div>

                <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Pesquisar por nome ou serviço..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                    <Button variant="outline">
                        <SlidersHorizontal className="mr-2 h-4 w-4" /> Filtros
                    </Button>
                </div>

                <div className="mb-8 flex flex-wrap gap-2">
                    <button
                        // onClick={() => router({ search: { q: query || undefined } })}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${!categoria ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary/50 hover:border-primary"
                            }`}
                    >
                        Todas
                    </button>
                    {categorias.map((c) => (
                        <button
                            key={c.slug}
                            //   onClick={() => router({ search: { categoria: c.slug, q: query || undefined } })}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${categoria === c.slug ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary/50 hover:border-primary"
                                }`}
                        >
                            <CategoriaIcone nome={c.icone} className="h-3.5 w-3.5" />
                            {c.nome}
                        </button>
                    ))}
                </div>

                {filtrados.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border p-12 text-center">
                        <p className="text-muted-foreground">Nenhum profissional encontrado para os filtros aplicados.</p>
                    </div>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {filtrados.map((p) => (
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
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="border-success/30 bg-success/5 text-success">{p.disponibilidade}</Badge>
                                        <span className="font-semibold text-foreground">{p.preco}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
