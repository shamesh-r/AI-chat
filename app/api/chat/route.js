import { getOpenRouterResponse } from "../../../lib/openRouter";

export async function POST(request) {
  try {
    const { messages } = await request.json();
    return await getOpenRouterResponse(messages);
  } catch (error) {
    console.error("Chat request failed:", error);
    return Response.json(
      { error: "Unable to generate a response" },
      { status: 500 },
    );
  }
}
