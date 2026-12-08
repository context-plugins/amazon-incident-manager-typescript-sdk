import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourcePolicyRequest = {
  /** The Amazon Resource Name (ARN) of the response plan to add the resource policy to. */
  resourceArn: string;
  /** Details of the resource policy. */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyRequestSchema: Schema<PutResourcePolicyRequest> =
  s.object<PutResourcePolicyRequest>(
    {
      resourceArn: s.string(),
      policy: s.string(),
    },
    { additionalProperties: s.json() },
  );
