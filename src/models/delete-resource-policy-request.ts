import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourcePolicyRequest = {
  /** The Amazon Resource Name (ARN) of the resource you're deleting the policy from. */
  resourceArn: string;
  /** The ID of the resource policy you're deleting. */
  policyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourcePolicyRequestSchema: Schema<DeleteResourcePolicyRequest> =
  s.object<DeleteResourcePolicyRequest>(
    {
      resourceArn: s.string(),
      policyId: s.string(),
    },
    { additionalProperties: s.json() },
  );
