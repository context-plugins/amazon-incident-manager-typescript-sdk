import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRotation = {
  SsmContactsUpdateRotation: "SSMContacts.UpdateRotation",
} as const;
export type XAmzTargetUpdateRotation =
  | (typeof XAmzTargetUpdateRotation)[keyof typeof XAmzTargetUpdateRotation]
  | (string & {});

export const xAmzTargetUpdateRotationSchema: EnumSchema<XAmzTargetUpdateRotation> =
  s.enumOf<XAmzTargetUpdateRotation>(XAmzTargetUpdateRotation);
