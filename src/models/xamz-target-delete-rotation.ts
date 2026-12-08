import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRotation = {
  SsmContactsDeleteRotation: "SSMContacts.DeleteRotation",
} as const;
export type XAmzTargetDeleteRotation =
  | (typeof XAmzTargetDeleteRotation)[keyof typeof XAmzTargetDeleteRotation]
  | (string & {});

export const xAmzTargetDeleteRotationSchema: EnumSchema<XAmzTargetDeleteRotation> =
  s.enumOf<XAmzTargetDeleteRotation>(XAmzTargetDeleteRotation);
