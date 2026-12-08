import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRotationOverrides = {
  SsmContactsListRotationOverrides: "SSMContacts.ListRotationOverrides",
} as const;
export type XAmzTargetListRotationOverrides =
  | (typeof XAmzTargetListRotationOverrides)[keyof typeof XAmzTargetListRotationOverrides]
  | (string & {});

export const xAmzTargetListRotationOverridesSchema: EnumSchema<XAmzTargetListRotationOverrides> =
  s.enumOf<XAmzTargetListRotationOverrides>(XAmzTargetListRotationOverrides);
