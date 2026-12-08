import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContact = {
  SsmContactsUpdateContact: "SSMContacts.UpdateContact",
} as const;
export type XAmzTargetUpdateContact =
  | (typeof XAmzTargetUpdateContact)[keyof typeof XAmzTargetUpdateContact]
  | (string & {});

export const xAmzTargetUpdateContactSchema: EnumSchema<XAmzTargetUpdateContact> =
  s.enumOf<XAmzTargetUpdateContact>(XAmzTargetUpdateContact);
