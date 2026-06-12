"use client"

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, User, AlertCircle, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { analisarProblema, type IntentResult } from "@/lib/mock-data";
import Link from "next/link";
import { CategoriaIcone } from "./CategoriaIcone";


type Msg =
    | { role: "user"; text: string }
    | { role: "ai"; text: string; analise?: IntentResult };

const exemplos = [
    "O meu computador está muito lento",
    "Tenho uma fuga de água na cozinha",
    "A máquina de lavar não liga",
    "A porta da entrada está a cair",
];

export function ChatDemo({ compact = false }: { compact?: boolean }) {
    const [msgs, setMsgs] = useState<Msg[]>([
        { role: "ai", text: "Olá! Descreva o seu problema em poucas palavras. Eu identifico que tipo de profissional precisa." },
    ]);
    const [input, setInput] = useState("");
    const [pensando, setPensando] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }, [msgs, pensando]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    function enviar(texto?: string) {
        const t = (texto ?? input).trim();
        if (!t) return;
        setInput("");
        setMsgs((m) => [...m, { role: "user", text: t }]);
        setPensando(true);
        setTimeout(() => {
            const analise = analisarProblema(t);
            setMsgs((m) => [...m, { role: "ai", text: analise.resumo, analise }]);
            setPensando(false);
            inputRef.current?.focus();
        }, 700);
    }

    return (
        <div className={`flex flex-col rounded-2xl border border-border bg-card shadow-[var(--shadow-elegant)] ${compact ? "h-[520px]" : "h-[640px]"}`}>
            <div className="flex items-center gap-2 border-b border-border px-5 py-3">
                <div className="grid h-8 w-8 place-items-center rounded-md bg-[image:var(--gradient-primary)] text-primary-foreground">
                    <Sparkles className="h-4 w-4" />
                </div>
                <div>
                    <div className="text-sm font-semibold">Assistente Resolva</div>
                    <div className="text-xs text-muted-foreground">IA online · responde em segundos</div>
                </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                {msgs.map((m, i) => (
                    <MsgBubble key={i} msg={m} />
                ))}
                {pensando && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-primary">
                            <Sparkles className="h-4 w-4" />
                        </div>
                        <span className="inline-flex gap-1">
                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                        </span>
                        A analisar...
                    </div>
                )}
            </div>

            {msgs.length <= 1 && (
                <div className="border-t border-border px-5 py-3">
                    <div className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">Exemplos</div>
                    <div className="flex flex-wrap gap-2">
                        {exemplos.map((e) => (
                            <button
                                key={e}
                                onClick={() => enviar(e)}
                                className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary hover:bg-accent"
                            >
                                {e}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <form
                onSubmit={(e) => { e.preventDefault(); enviar(); }}
                className="flex items-end gap-2 border-t border-border p-3"
            >
                <Button type="button" variant="ghost" size="icon" className="shrink-0" title="Enviar foto (demo)">
                    <ImagePlus className="h-5 w-5" />
                </Button>
                <Textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); enviar(); }
                    }}
                    placeholder="Descreva o seu problema..."
                    rows={1}
                    className="min-h-10 resize-none"
                />
                <Button type="submit" size="icon" className="shrink-0 bg-[image:var(--gradient-primary)] text-primary-foreground" disabled={!input.trim() || pensando}>
                    <Send className="h-4 w-4" />
                </Button>
            </form>
        </div>
    );
}

function MsgBubble({ msg }: { msg: Msg }) {
    if (msg.role === "user") {
        return (
            <div className="flex justify-end gap-2">
                <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground shadow-sm">
                    {msg.text}
                </div>
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <User className="h-4 w-4" />
                </div>
            </div>
        );
    }
    return (
        <div className="flex gap-2">
            <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Sparkles className="h-4 w-4" />
            </div>
            <div className="flex-1 space-y-3">
                <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-secondary px-4 py-2.5 text-sm text-foreground">
                    {msg.text}
                </div>
                {msg.analise && <AnaliseCard analise={msg.analise} />}
            </div>
        </div>
    );
}

function AnaliseCard({ analise }: { analise: IntentResult }) {
    const urgenciaCor = {
        baixa: "bg-success/10 text-success border-success/20",
        média: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
        alta: "bg-destructive/10 text-destructive border-destructive/20",
    }[analise.urgencia];

    return (
        <div className="space-y-3 rounded-xl border border-border bg-background p-4">
            <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Análise</span>
                <Badge variant="outline" className={urgenciaCor}>
                    <AlertCircle className="mr-1 h-3 w-3" /> Urgência {analise.urgencia}
                </Badge>
            </div>

            <div>
                <div className="mb-2 text-xs font-medium text-muted-foreground">Profissionais recomendados</div>
                <div className="grid gap-2 sm:grid-cols-2">
                    {analise.categoriasSugeridas.map((c) => {
                        const cat = categorias.find((x) => x.slug === c.slug);
                        return (
                            <Link
                                key={c.slug}
                                href={`/buscar?categoria=${c.slug}`}
                                className="group flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition hover:border-primary hover:shadow-[var(--shadow-soft)]"
                            >
                                <div className="grid h-10 w-10 place-items-center rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground">
                                    <CategoriaIcone nome={cat?.icone ?? "Wrench"} className="h-5 w-5" />
                                </div>
                                <div className="min-w-0">
                                    <div className="truncate text-sm font-semibold group-hover:text-primary">{c.nome}</div>
                                    <div className="truncate text-xs text-muted-foreground">{c.razao}</div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>

            {analise.passos.length > 0 && (
                <div>
                    <div className="mb-1.5 text-xs font-medium text-muted-foreground">Enquanto espera, pode</div>
                    <ul className="space-y-1 text-sm">
                        {analise.passos.map((p) => (
                            <li key={p} className="flex gap-2 text-foreground">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                {p}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
