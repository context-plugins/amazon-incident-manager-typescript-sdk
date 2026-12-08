import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactTargetInfo = {
  /** The Amazon Resource Name (ARN) of the contact. */
  contactId?: string;
  /**
   * A Boolean value determining if the contact's acknowledgement stops the progress of stages in
   * the plan.
   */
  isEssential: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTargetInfoSchema: Schema<ContactTargetInfo> = s.object<ContactTargetInfo>(
  {
    contactId: s.optional(s.string()),
    isEssential: s.boolean(),
    _keysMap: {
      contactId: "ContactId",
      isEssential: "IsEssential",
    },
  },
  { additionalProperties: s.json() },
);
