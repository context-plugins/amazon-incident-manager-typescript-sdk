import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactResult = {
  /** The Amazon Resource Name (ARN) of the created contact or escalation plan. */
  contactArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactResultSchema: Schema<CreateContactResult> = s.object<CreateContactResult>(
  {
    contactArn: s.string(),
    _keysMap: {
      contactArn: "ContactArn",
    },
  },
  { additionalProperties: s.json() },
);
