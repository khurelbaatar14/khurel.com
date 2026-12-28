/** What a contact message is about: value sent → label shown. Used by the form and the e-mail. */
export const topics = {
  consulting: "AI consulting",
  lessons: "Startup lessons",
  other: "Something else",
} as const;

export type Topic = keyof typeof topics;

export const isTopic = (v: unknown): v is Topic => typeof v === "string" && Object.hasOwn(topics, v);
