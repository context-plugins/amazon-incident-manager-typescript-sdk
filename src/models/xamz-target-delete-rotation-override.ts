import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRotationOverride = {
  SsmContactsDeleteRotationOverride: "SSMContacts.DeleteRotationOverride",
} as const;
export type XAmzTargetDeleteRotationOverride =
  | (typeof XAmzTargetDeleteRotationOverride)[keyof typeof XAmzTargetDeleteRotationOverride]
  | (string & {});

export const xAmzTargetDeleteRotationOverrideSchema: EnumSchema<XAmzTargetDeleteRotationOverride> =
  s.enumOf<XAmzTargetDeleteRotationOverride>(XAmzTargetDeleteRotationOverride);
