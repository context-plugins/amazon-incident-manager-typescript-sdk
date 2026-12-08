import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteContactRequest = {
  /** The Amazon Resource Name (ARN) of the contact that you're deleting. */
  contactId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteContactRequestSchema: Schema<DeleteContactRequest> = s.object<DeleteContactRequest>(
  {
    contactId: s.string(),
    _keysMap: {
      contactId: "ContactId",
    },
  },
  { additionalProperties: s.json() },
);
