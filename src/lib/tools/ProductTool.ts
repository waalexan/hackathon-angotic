import { tool } from "ai"
import { z } from "zod"

export const ProductSearchTool = tool({
  description: "Busca produtos no estoque usando referência textual (nome, categoria, tags, cor, tamanho, material, marca). Pergunte com 'input-available' antes da operação.",
  inputSchema: z.object({
    ref: z.string().describe("Texto de referência para buscar produtos (nome, categoria, tags, cor, tamanho, material, marca)"),
  }),
  async *execute({ ref }) {
    yield {
      state: "pending",
      description: `Buscando produtos com referência: ${ref}`,
    };

    try {
      const products = null

      yield {
        state: "success",
        description: "description",
        products,
      };

      return products;
    } catch (error: any) {
      yield {
        state: "error",
        description: `Erro na busca: ${error.message}`,
      };
      throw error;
    }
  },
});