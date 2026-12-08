import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutContactPolicy = {
  SsmContactsPutContactPolicy: "SSMContacts.PutContactPolicy",
} as const;
export type XAmzTargetPutContactPolicy =
  | (typeof XAmzTargetPutContactPolicy)[keyof typeof XAmzTargetPutContactPolicy]
  | (string & {});

export const xAmzTargetPutContactPolicySchema: EnumSchema<XAmzTargetPutContactPolicy> =
  s.enumOf<XAmzTargetPutContactPolicy>(XAmzTargetPutContactPolicy);
