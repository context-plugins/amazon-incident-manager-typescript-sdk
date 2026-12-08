import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPreviewRotationShifts = {
  SsmContactsListPreviewRotationShifts: "SSMContacts.ListPreviewRotationShifts",
} as const;
export type XAmzTargetListPreviewRotationShifts =
  | (typeof XAmzTargetListPreviewRotationShifts)[keyof typeof XAmzTargetListPreviewRotationShifts]
  | (string & {});

export const xAmzTargetListPreviewRotationShiftsSchema: EnumSchema<XAmzTargetListPreviewRotationShifts> =
  s.enumOf<XAmzTargetListPreviewRotationShifts>(XAmzTargetListPreviewRotationShifts);
