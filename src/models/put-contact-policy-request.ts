import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutContactPolicyRequest = {
  /** The Amazon Resource Name (ARN) of the contact or escalation plan. */
  contactArn: string;
  /** Details of the resource policy. */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putContactPolicyRequestSchema: Schema<PutContactPolicyRequest> =
  s.object<PutContactPolicyRequest>(
    {
      contactArn: s.string(),
      policy: s.string(),
      _keysMap: {
        contactArn: "ContactArn",
        policy: "Policy",
      },
    },
    { additionalProperties: s.json() },
  );
