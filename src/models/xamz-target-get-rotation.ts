import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRotation = {
  SsmContactsGetRotation: "SSMContacts.GetRotation",
} as const;
export type XAmzTargetGetRotation =
  | (typeof XAmzTargetGetRotation)[keyof typeof XAmzTargetGetRotation]
  | (string & {});

export const xAmzTargetGetRotationSchema: EnumSchema<XAmzTargetGetRotation> =
  s.enumOf<XAmzTargetGetRotation>(XAmzTargetGetRotation);
