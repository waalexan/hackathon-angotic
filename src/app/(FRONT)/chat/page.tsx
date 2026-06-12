import { ChatDemo } from "@/components/layouts/ChatDemo";
import { Footer, Navbar } from "@/components/layouts/Navbar";

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Descreva o seu problema</h1>
          <p className="mt-2 text-muted-foreground">
            Escreva em linguagem natural. A IA identifica que tipo de profissional precisa e sugere opções.
          </p>
        </div>
        <ChatDemo />
      </main>
      <Footer />
    </div>
  );
}
