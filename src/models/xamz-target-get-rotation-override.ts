import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRotationOverride = {
  SsmContactsGetRotationOverride: "SSMContacts.GetRotationOverride",
} as const;
export type XAmzTargetGetRotationOverride =
  | (typeof XAmzTargetGetRotationOverride)[keyof typeof XAmzTargetGetRotationOverride]
  | (string & {});

export const xAmzTargetGetRotationOverrideSchema: EnumSchema<XAmzTargetGetRotationOverride> =
  s.enumOf<XAmzTargetGetRotationOverride>(XAmzTargetGetRotationOverride);
