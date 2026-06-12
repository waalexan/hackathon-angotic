import { MessageSquareText, Sparkles, CheckCircle2, ShieldCheck, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer, Navbar } from "@/components/layouts/Navbar";
import Link from "next/link";

export default function ComoFunciona() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Como funciona a Resolva</h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Transformamos "preciso encontrar um profissional" em "o meu problema está resolvido".
                </p>

                <div className="mt-12 space-y-12">
                    <Step n="1" icon={MessageSquareText} title="Descreva o problema">
                        Esqueça os jargões. Escreva em linguagem natural — "a torneira está a pingar", "o computador está lento", "preciso de pintar a sala" — ou envie uma foto. Não precisa de saber qual é o profissional certo.
                    </Step>
                    <Step n="2" icon={Sparkles} title="A IA interpreta e classifica">
                        O nosso modelo identifica a categoria do problema, sugere o tipo de profissional ideal, avalia a urgência e propõe primeiros passos que pode dar enquanto espera.
                    </Step>
                    <Step n="3" icon={Users} title="Veja profissionais qualificados">
                        Apresentamos uma lista curta de profissionais verificados, próximos de si, com avaliações reais de outros clientes. Sem suposições, sem indicações cegas.
                    </Step>
                    <Step n="4" icon={CheckCircle2} title="Contrate em minutos">
                        Peça orçamento, agende, converse pelo chat e partilhe fotos. O profissional responde, negoceia ou aceita — tudo dentro da plataforma.
                    </Step>
                    <Step n="5" icon={Star} title="Avalie e ajude a comunidade">
                        Após o serviço, avalia qualidade, pontualidade, comunicação e preço. A sua avaliação alimenta a reputação e ajuda outros a escolher melhor.
                    </Step>
                </div>

                <div className="mt-16 rounded-2xl border border-border bg-card p-8 text-center shadow-[var(--shadow-soft)]">
                    <ShieldCheck className="mx-auto h-10 w-10 text-success" />
                    <h2 className="mt-3 font-display text-2xl font-bold">Garantia Resolva</h2>
                    <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
                        Profissionais verificados, pagamento seguro e mediação em caso de disputa.
                        Resolvemos o problema — e protegemos as duas partes.
                    </p>
                    <Button asChild size="lg" className="mt-6 bg-[image:var(--gradient-primary)] text-primary-foreground">
                        <Link href="/chat">Descrever um problema agora</Link>
                    </Button>
                </div>
            </main>
            <Footer />
        </div>
    );
}

function Step({ n, icon: Icon, title, children }: { n: string; icon: typeof MessageSquareText; title: string; children: React.ReactNode }) {
    return (
        <div className="flex gap-5">
            <div className="flex flex-col items-center">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-soft)]">
                    <Icon className="h-6 w-6" />
                </div>
                <div className="mt-2 text-xs font-bold text-muted-foreground">{n}</div>
            </div>
            <div className="flex-1 pt-1.5">
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{children}</p>
            </div>
        </div>
    );
}
