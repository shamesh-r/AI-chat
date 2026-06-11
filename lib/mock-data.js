export const suggestedPrompts = [
  {
    id: "1",
    icon: "terminal",
    title: "Explain React Hooks",
    description: "Deep dive into useEffect and memoization.",
    prompt: "Explain React Hooks, especially useEffect and memoization.",
    iconClass: "text-primary-fixed",
  },
  {
    id: "2",
    icon: "mail",
    title: "Write an email",
    description: "Craft a professional follow-up for a developer role.",
    prompt: "Write a professional follow-up email for a developer role.",
    iconClass: "text-secondary",
  },
  {
    id: "3",
    icon: "database",
    title: "Generate SQL query",
    description: "Build a complex join for analytics data.",
    prompt: "Generate a SQL query with a complex join for analytics data.",
    iconClass: "text-tertiary",
  },
  {
    id: "4",
    icon: "description",
    title: "Summarize this text",
    description: "Extract key insights from long documentation.",
    prompt: "Summarize long documentation and extract key insights.",
    iconClass: "text-primary",
  },
];

export const chatHistory = [
  { id: "1", title: "React Hook Optimization", period: "today" },
  { id: "2", title: "Neural Network Architectures", period: "today" },
  { id: "3", title: "Marketing Email Draft", period: "yesterday" },
  { id: "4", title: "SQL Query Generator", period: "yesterday" },
];

export function getMockReply(userMessage) {
  const lower = userMessage.toLowerCase();

  if (lower.includes("react") || lower.includes("hook")) {
    return "React Hooks let you use state and lifecycle features in function components. useEffect runs side effects after render — pair it with useMemo or useCallback to avoid unnecessary re-renders.";
  }

  if (lower.includes("email")) {
    return "Here's a draft:\n\nHi [Name],\n\nThank you for the opportunity to interview for the developer role. I enjoyed learning about your team and would welcome the chance to contribute.\n\nBest regards";
  }

  if (lower.includes("sql")) {
    return "SELECT u.name, COUNT(o.id) AS order_count\nFROM users u\nJOIN orders o ON o.user_id = u.id\nGROUP BY u.id\nORDER BY order_count DESC;";
  }

  if (lower.includes("summarize")) {
    return "Key insights: focus on the core problem, break work into small deliverables, document decisions early, and validate assumptions with users before scaling.";
  }

  return "Thanks for your message. I'm a mock assistant — connect a real AI backend to get live responses.";
}
