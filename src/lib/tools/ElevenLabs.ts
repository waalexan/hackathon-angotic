import { tool } from "ai";
import { z } from "zod";

const ElevenLabsSchema = z.object({
  messagem: z.string().optional().describe("mensagem do áudio com no máximo 100 caracteres"),
});

export const ElevenLabsTool = tool({
  description: "Gera um áudio com ElevenLabs para responder a minha pergunta",
  inputSchema: ElevenLabsSchema,

  async *execute({ messagem }) {
    if (!messagem) messagem = "Olá!"; // fallback
    yield { state: "initializing" as const, description: "Processando pergunta..." };

    try {
      const response = await fetch(
        "https://api.elevenlabs.io/v1/text-to-speech/EXAVITQu4vr4xnSDxMaL",
        {
          method: "POST",
          headers: {
            "xi-api-key": process.env.ELEVEN_API_KEY!,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            text: messagem,
            voice_settings: { stability: 0.5, similarity_boost: 0.75 }
          })
        }
      );

      const audioBuffer = await response.arrayBuffer();

      // ✅ Converte para Base64 no Node.js
      const base64Audio = Buffer.from(audioBuffer).toString('base64');

      yield {
        state: "ready" as const,
        description: "Áudio gerado com sucesso!",
        audioBase64Url: base64Audio,
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        message: "Automação finalizada com êxito",
        audioBase64Url: base64Audio,
        timestamp: new Date().toISOString(),
      };
    } catch (error: any) {
      yield { state: "error" as const, description: error.message };
      throw error;
    }
  }
});