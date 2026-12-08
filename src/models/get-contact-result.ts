import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { planSchema, type Plan } from "./plan.js";
import { typeVariantOwbjtgSchema, type TypeVariantOwbjtg } from "./type-variant-owbjtg.js";

export type GetContactResult = {
  /** The ARN of the contact or escalation plan. */
  contactArn: string;
  /** The alias of the contact or escalation plan. The alias is unique and identifiable. */
  alias: string;
  /** The full name of the contact or escalation plan. */
  displayName?: string;
  /** The type of contact. */
  type: TypeVariantOwbjtg;
  plan: Plan;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContactResultSchema: Schema<GetContactResult> = s.object<GetContactResult>(
  {
    contactArn: s.string(),
    alias: s.string(),
    displayName: s.optional(s.string()),
    type: typeVariantOwbjtgSchema,
    plan: planSchema,
    _keysMap: {
      contactArn: "ContactArn",
      alias: "Alias",
      displayName: "DisplayName",
      type: "Type",
      plan: "Plan",
    },
  },
  { additionalProperties: s.json() },
);
