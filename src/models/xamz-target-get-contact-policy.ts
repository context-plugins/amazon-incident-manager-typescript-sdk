import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContactPolicy = {
  SsmContactsGetContactPolicy: "SSMContacts.GetContactPolicy",
} as const;
export type XAmzTargetGetContactPolicy =
  | (typeof XAmzTargetGetContactPolicy)[keyof typeof XAmzTargetGetContactPolicy]
  | (string & {});

export const xAmzTargetGetContactPolicySchema: EnumSchema<XAmzTargetGetContactPolicy> =
  s.enumOf<XAmzTargetGetContactPolicy>(XAmzTargetGetContactPolicy);
