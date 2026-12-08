import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type NotificationTargetItem = {
  /** The Amazon Resource Name (ARN) of the SNS topic. */
  snsTopicArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationTargetItemSchema: Schema<NotificationTargetItem> = s.object<NotificationTargetItem>(
  {
    snsTopicArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
