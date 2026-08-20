import {
  getOpenRouterResponse,
  OpenRouterError,
} from "../../../lib/openRouter";

const ALLOWED_ROLES = new Set(["system", "user", "assistant"]);

function isValidMessage(message) {
  return (
    message &&
    typeof message === "object" &&
    ALLOWED_ROLES.has(message.role) &&
    typeof message.content === "string"
  );
}

export async function POST(request) {
  try {
    const { messages } = await request.json();

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      !messages.every(isValidMessage)
    ) {
      return Response.json(
        { error: "Messages must be a non-empty array of chat messages" },
        { status: 400 },
      );
    }

    return await getOpenRouterResponse(messages, request.signal);
  } catch (error) {
    if (request.signal.aborted || error?.name === "AbortError") {
      return new Response(null, { status: 499 });
    }

    console.error("Chat request failed:", error);
    return Response.json(
      { error: "Unable to generate a response" },
      { status: error instanceof OpenRouterError ? error.status : 500 },
    );
  }
}
