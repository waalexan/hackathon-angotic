import { convertToModelMessages, streamText, UIMessage } from "ai"
import type { NextRequest } from "next/server"
import { systemPrompt } from "./system";
import { getModel } from "@/lib/config";
import { ProductSearchTool } from "@/lib/tools/ProductTool";
import { TTSTool } from "@/lib/tools/tts.tool";

export const maxDuration = 30

export async function POST(req: NextRequest) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    // const mcpClient = await createMCPClient({
    //   transport: {
    //     type: "http",
    //     url: "https://796e4a3d-9cb3-4c24-90f4-9b4032ab5d8b.search.ai.cloudflare.com/mcp",
    //   },
    // });

    // const mcpTools = await mcpClient.tools();

    const metadata = messages.at(-1)?.metadata as {
      model: string;
      webSearch?: boolean;
      organizationId: string;
      userId: string;
      voice?: boolean;
    };

    const system = await systemPrompt

    const stream = streamText({
      model: getModel(metadata.model),
      messages: await convertToModelMessages(messages),
      system,
      tools: {
        productSearch: ProductSearchTool,
        tts: TTSTool
      },
      toolChoice: "auto",
    })

    return stream.toUIMessageStreamResponse({
      sendSources: true,
      sendReasoning: true,
    })
  }
  catch (error: any) {
    console.error("Erro no endpoint de chat:", error)
    return new Response(
      JSON.stringify({
        error: "Erro interno do servidor",
        ...(process.env.NODE_ENV === "development" && { details: error.message }),
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    )
  }
}