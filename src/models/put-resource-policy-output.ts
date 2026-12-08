import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourcePolicyOutput = {
  /** The ID of the resource policy. */
  policyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyOutputSchema: Schema<PutResourcePolicyOutput> =
  s.object<PutResourcePolicyOutput>(
    {
      policyId: s.string(),
    },
    { additionalProperties: s.json() },
  );
