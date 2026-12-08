import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type Contact = {
  /** The Amazon Resource Name (ARN) of the contact or escalation plan. */
  contactArn: string;
  /** The unique and identifiable alias of the contact or escalation plan. */
  alias: string;
  /** The full name of the contact or escalation plan. */
  displayName?: string;
  /**
   * The type of contact. PERSONAL: A single, individual contact. ESCALATION: An escalation plan.
   * ONCALL_SCHEDULE: An on-call schedule.
   */
  type: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSchema: Schema<Contact> = s.object<Contact>(
  {
    contactArn: s.string(),
    alias: s.string(),
    displayName: s.optional(s.string()),
    type: typeSchema,
    _keysMap: {
      contactArn: "ContactArn",
      alias: "Alias",
      displayName: "DisplayName",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
