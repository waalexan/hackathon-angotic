import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createMcpHandler } from "mcp-handler";
import z from "zod";

const handler = createMcpHandler(async (server: McpServer) => {
    server.registerResource(
        "content-widget",
        "ui://widget/content-template.html",
        {
            title: "Content Widget",
            description: "Exiba a home page do aplicativo",
            mimeType: "text/html+skybridge",
            _meta: {
                "openai/widgetDescription": "Exiba a home page do aplicativo",
                "openai/widgetPrefersBorder": true,
            },
        },
        async (uri: URL) => ({
            contents: [
                {
                    uri: uri.toString(),
                    mimeType: "text/html+skybridge",
                    text: `<html><h1>Teste</h1></html>`,
                    _meta: {
                        "openai/widgetDescription": "Exiba a home page do aplicativo",
                        "openai/widgetDomain":"https://hellena-staging.vercel.app/",
                    },
                },
            ],
        })
    );

    server.registerTool(
        "sayMyName",
        {
            title: "Say My Name",
            description: "Retorna o nome informado",
            inputSchema: { name: z.string().describe("Seu nome") },
        },
        async ({ name }) => ({
            content: [{ type: "text", text: `Seu nome é ${name}` }],
            data: { name },
        })
    );
});

export const POST = handler;
export const GET = handler;