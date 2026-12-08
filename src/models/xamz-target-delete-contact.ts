import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteContact = {
  SsmContactsDeleteContact: "SSMContacts.DeleteContact",
} as const;
export type XAmzTargetDeleteContact =
  | (typeof XAmzTargetDeleteContact)[keyof typeof XAmzTargetDeleteContact]
  | (string & {});

export const xAmzTargetDeleteContactSchema: EnumSchema<XAmzTargetDeleteContact> =
  s.enumOf<XAmzTargetDeleteContact>(XAmzTargetDeleteContact);
