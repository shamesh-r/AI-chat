export class OpenRouterError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.name = "OpenRouterError";
    this.status = status;
  }
}

export async function getOpenRouterResponse(messages, signal) {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new OpenRouterError("OPENROUTER_API_KEY is not configured", 500);
  }

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages,
        stream: true,
      }),
      signal,
    },
  );

  if (!response.ok) {
    const detail = await response.text();
    console.error(`OpenRouter request failed (${response.status}):`, detail);
    throw new OpenRouterError("The model provider rejected the request");
  }

  if (!response.body) {
    throw new OpenRouterError("The model provider returned an empty response");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";

  function encodeEvent(type, payload = {}) {
    return encoder.encode(`${JSON.stringify({ type, ...payload })}\n`);
  }

  function processEvent(event, controller) {
    const data = event
      .split("\n")
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trimStart())
      .join("\n");

    if (!data || data === "[DONE]") return;

    const chunk = JSON.parse(data);
    if (chunk.error) {
      throw new OpenRouterError(
        chunk.error.message || "The model provider stopped the response",
      );
    }

    const content = chunk.choices?.[0]?.delta?.content;

    if (content) {
      controller.enqueue(encodeEvent("delta", { content }));
    }
  }

  const stream = new ReadableStream({
    async start(controller) {
      try {
        while (true) {
          const { done, value } = await reader.read();
          buffer = (
            buffer + decoder.decode(value, { stream: !done })
          ).replace(/\r\n/g, "\n");

          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";

          for (const event of events) {
            processEvent(event, controller);
          }

          if (done) {
            if (buffer.trim()) processEvent(buffer, controller);
            controller.enqueue(encodeEvent("done"));
            controller.close();
            break;
          }
        }
      } catch (error) {
        if (signal?.aborted) {
          try {
            controller.close();
          } catch {
            // The consumer may already have cancelled the stream.
          }
          return;
        }

        console.error("OpenRouter stream failed:", error);
        try {
          controller.enqueue(
            encodeEvent("error", {
              message: "The response was interrupted. Please try again.",
            }),
          );
          controller.close();
        } catch {
          // The consumer disconnected before the error could be delivered.
        }
      }
    },
    cancel() {
      reader.cancel();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
    },
  });
}
