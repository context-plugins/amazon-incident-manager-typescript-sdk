import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartEngagementResult = {
  /** The ARN of the engagement. */
  engagementArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startEngagementResultSchema: Schema<StartEngagementResult> = s.object<StartEngagementResult>(
  {
    engagementArn: s.string(),
    _keysMap: {
      engagementArn: "EngagementArn",
    },
  },
  { additionalProperties: s.json() },
);
