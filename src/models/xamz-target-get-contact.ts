import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContact = {
  SsmContactsGetContact: "SSMContacts.GetContact",
} as const;
export type XAmzTargetGetContact =
  | (typeof XAmzTargetGetContact)[keyof typeof XAmzTargetGetContact]
  | (string & {});

export const xAmzTargetGetContactSchema: EnumSchema<XAmzTargetGetContact> =
  s.enumOf<XAmzTargetGetContact>(XAmzTargetGetContact);
