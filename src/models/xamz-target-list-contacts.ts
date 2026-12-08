import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContacts = {
  SsmContactsListContacts: "SSMContacts.ListContacts",
} as const;
export type XAmzTargetListContacts =
  | (typeof XAmzTargetListContacts)[keyof typeof XAmzTargetListContacts]
  | (string & {});

export const xAmzTargetListContactsSchema: EnumSchema<XAmzTargetListContacts> =
  s.enumOf<XAmzTargetListContacts>(XAmzTargetListContacts);
