import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopEngagementRequest = {
  /** The Amazon Resource Name (ARN) of the engagement. */
  engagementId: string;
  /** The reason that you're stopping the engagement. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopEngagementRequestSchema: Schema<StopEngagementRequest> = s.object<StopEngagementRequest>(
  {
    engagementId: s.string(),
    reason: s.optional(s.string()),
    _keysMap: {
      engagementId: "EngagementId",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
