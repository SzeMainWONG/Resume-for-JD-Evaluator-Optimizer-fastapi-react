import { CopilotRuntime, AnthropicAdapter, OpenAIAdapter } from "@copilotkit/runtime";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const copilotRuntime = new CopilotRuntime();

    // Determine adapter based on configured environment keys
    let adapter;
    if (process.env.ANTHROPIC_API_KEY) {
      adapter = new AnthropicAdapter({
        apiKey: process.env.ANTHROPIC_API_KEY,
      });
    } else if (process.env.OPENAI_API_KEY) {
      adapter = new OpenAIAdapter({
        apiKey: process.env.OPENAI_API_KEY,
      });
    } else {
      // Fallback adapter for testing/sandboxes
      adapter = new AnthropicAdapter({
        apiKey: "placeholder-key-for-local-routing",
      });
    }

    const response = await copilotRuntime.response(req, adapter);
    return response;
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
