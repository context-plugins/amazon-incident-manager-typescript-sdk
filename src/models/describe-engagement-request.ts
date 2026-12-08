import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeEngagementRequest = {
  /** The Amazon Resource Name (ARN) of the engagement you want the details of. */
  engagementId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEngagementRequestSchema: Schema<DescribeEngagementRequest> =
  s.object<DescribeEngagementRequest>(
    {
      engagementId: s.string(),
      _keysMap: {
        engagementId: "EngagementId",
      },
    },
    { additionalProperties: s.json() },
  );
