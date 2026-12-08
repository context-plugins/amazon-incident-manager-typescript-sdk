import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRotations = {
  SsmContactsListRotations: "SSMContacts.ListRotations",
} as const;
export type XAmzTargetListRotations =
  | (typeof XAmzTargetListRotations)[keyof typeof XAmzTargetListRotations]
  | (string & {});

export const xAmzTargetListRotationsSchema: EnumSchema<XAmzTargetListRotations> =
  s.enumOf<XAmzTargetListRotations>(XAmzTargetListRotations);
