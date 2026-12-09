// Streams a text generation through Vercel AI Gateway and prints it as it arrives.
// Usage: node --env-file=.env.local scripts/ai-stream.mjs ["your prompt"]
// Auth: AI_GATEWAY_API_KEY (or VERCEL_OIDC_TOKEN from `vercel env pull`). A plain model string
// such as "openai/gpt-6-astra" routes through the gateway; no provider package is needed.
import { streamText } from "ai";

if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL_OIDC_TOKEN) {
  console.error("Set AI_GATEWAY_API_KEY (e.g. in .env.local) or pull VERCEL_OIDC_TOKEN first.");
  process.exit(1);
}

const model = process.env.AI_GATEWAY_MODEL || "openai/gpt-6-astra";
const prompt =
  process.argv[2] ?? "In two sentences, explain what an AI gateway does for an application.";

// Stream errors (auth, billing, rate limits) arrive here instead of being thrown.
let streamError;
const result = streamText({
  model,
  prompt,
  onError: ({ error }) => {
    streamError = error;
  },
});

try {
  for await (const delta of result.textStream) {
    process.stdout.write(delta);
  }
  const usage = await result.usage;
  console.error(
    `\n\n[${model}] finish=${await result.finishReason} in=${usage.inputTokens ?? "?"} out=${usage.outputTokens ?? "?"} tokens`,
  );
} catch (error) {
  const e = streamError ?? error;
  const status = e?.statusCode ? ` (HTTP ${e.statusCode})` : "";
  console.error(`AI Gateway request failed${status}: ${e?.message ?? e}`);
  process.exit(1);
}
