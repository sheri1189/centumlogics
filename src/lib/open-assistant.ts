export const ASSISTANT_EVENT = "centum:assistant";

export type AssistantRequest = { topic?: string; flow?: "booking" | "query" };

/** Opens the chat widget from anywhere on the page. */
export function openAssistant(detail: AssistantRequest = {}) {
  window.dispatchEvent(new CustomEvent<AssistantRequest>(ASSISTANT_EVENT, { detail }));
}
