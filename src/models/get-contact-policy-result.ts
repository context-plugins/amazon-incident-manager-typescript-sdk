import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContactPolicyResult = {
  /** The ARN of the contact or escalation plan. */
  contactArn?: string;
  /** Details about the resource policy attached to the contact or escalation plan. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContactPolicyResultSchema: Schema<GetContactPolicyResult> = s.object<GetContactPolicyResult>(
  {
    contactArn: s.optional(s.string()),
    policy: s.optional(s.string()),
    _keysMap: {
      contactArn: "ContactArn",
      policy: "Policy",
    },
  },
  { additionalProperties: s.json() },
);
