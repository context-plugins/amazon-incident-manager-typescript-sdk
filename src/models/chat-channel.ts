import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ChatChannel = {
  empty?: Record<string, unknown>;
  /**
   * The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident.
   * You can also make updates to the incident through the chat channel by using the Amazon SNS
   * topics.
   */
  chatbotSns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatChannelSchema: Schema<ChatChannel> = s.object<ChatChannel>(
  {
    empty: s.optional(s.record(s.string(), s.unknown())),
    chatbotSns: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
