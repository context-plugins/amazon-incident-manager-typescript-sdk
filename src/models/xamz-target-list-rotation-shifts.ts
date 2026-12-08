import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRotationShifts = {
  SsmContactsListRotationShifts: "SSMContacts.ListRotationShifts",
} as const;
export type XAmzTargetListRotationShifts =
  | (typeof XAmzTargetListRotationShifts)[keyof typeof XAmzTargetListRotationShifts]
  | (string & {});

export const xAmzTargetListRotationShiftsSchema: EnumSchema<XAmzTargetListRotationShifts> =
  s.enumOf<XAmzTargetListRotationShifts>(XAmzTargetListRotationShifts);
