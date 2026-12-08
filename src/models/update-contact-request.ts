import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { planSchema, type Plan } from "./plan.js";

export type UpdateContactRequest = {
  /** The Amazon Resource Name (ARN) of the contact or escalation plan you're updating. */
  contactId: string;
  /** The full name of the contact or escalation plan. */
  displayName?: string;
  plan?: Plan;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContactRequestSchema: Schema<UpdateContactRequest> = s.object<UpdateContactRequest>(
  {
    contactId: s.string(),
    displayName: s.optional(s.string()),
    plan: s.optional(s.lazy(() => planSchema)),
    _keysMap: {
      contactId: "ContactId",
      displayName: "DisplayName",
      plan: "Plan",
    },
  },
  { additionalProperties: s.json() },
);
