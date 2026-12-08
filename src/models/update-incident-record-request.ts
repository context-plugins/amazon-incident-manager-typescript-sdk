import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chatChannelSchema, type ChatChannel } from "./chat-channel.js";
import { notificationTargetItemSchema, type NotificationTargetItem } from "./notification-target-item.js";

export type UpdateIncidentRecordRequest = {
  /**
   * A token that ensures that a client calls the operation only once with the specified details.
   */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the incident record you are updating. */
  arn: string;
  /** A brief description of the incident. */
  title?: string;
  /** A longer description of what occurred during the incident. */
  summary?: string;
  /**
   * Defines the impact of the incident to customers and applications. If you provide an impact for
   * an incident, it overwrites the impact provided by the response plan. Supported impact codes 1 -
   * Critical 2 - High 3 - Medium 4 - Low 5 - No Impact
   */
  impact?: number;
  /** The status of the incident. Possible statuses are Open or Resolved. */
  status?: string;
  /** Exactly one member is set. */
  chatChannel?: ChatChannel;
  /**
   * The Amazon SNS targets that Incident Manager notifies when a client updates an incident. Using
   * multiple SNS topics creates redundancy in the event that a Region is down during the incident.
   */
  notificationTargets?: NotificationTargetItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIncidentRecordRequestSchema: Schema<UpdateIncidentRecordRequest> =
  s.object<UpdateIncidentRecordRequest>(
    {
      clientToken: s.optional(s.string()),
      arn: s.string(),
      title: s.optional(s.string()),
      summary: s.optional(s.string()),
      impact: s.optional(s.int()),
      status: s.optional(s.string()),
      chatChannel: s.optional(s.lazy(() => chatChannelSchema)),
      notificationTargets: s.optional(s.array(s.lazy(() => notificationTargetItemSchema))),
    },
    { additionalProperties: s.json() },
  );
