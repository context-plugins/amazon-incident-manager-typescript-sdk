import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPagesByContact = {
  SsmContactsListPagesByContact: "SSMContacts.ListPagesByContact",
} as const;
export type XAmzTargetListPagesByContact =
  | (typeof XAmzTargetListPagesByContact)[keyof typeof XAmzTargetListPagesByContact]
  | (string & {});

export const xAmzTargetListPagesByContactSchema: EnumSchema<XAmzTargetListPagesByContact> =
  s.enumOf<XAmzTargetListPagesByContact>(XAmzTargetListPagesByContact);
