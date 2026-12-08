import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContactRequest = {
  /** The Amazon Resource Name (ARN) of the contact or escalation plan. */
  contactId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContactRequestSchema: Schema<GetContactRequest> = s.object<GetContactRequest>(
  {
    contactId: s.string(),
    _keysMap: {
      contactId: "ContactId",
    },
  },
  { additionalProperties: s.json() },
);
