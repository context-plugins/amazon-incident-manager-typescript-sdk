import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResponsePlanSummary = {
  /** The Amazon Resource Name (ARN) of the response plan. */
  arn: string;
  /** The name of the response plan. This can't include spaces. */
  name: string;
  /** The human readable name of the response plan. This can include spaces. */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responsePlanSummarySchema: Schema<ResponsePlanSummary> = s.object<ResponsePlanSummary>(
  {
    arn: s.string(),
    name: s.string(),
    displayName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
