import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateResponsePlanOutput = {
  /** The Amazon Resource Name (ARN) of the response plan. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createResponsePlanOutputSchema: Schema<CreateResponsePlanOutput> =
  s.object<CreateResponsePlanOutput>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
