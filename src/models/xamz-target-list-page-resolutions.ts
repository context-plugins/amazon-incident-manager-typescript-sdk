import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPageResolutions = {
  SsmContactsListPageResolutions: "SSMContacts.ListPageResolutions",
} as const;
export type XAmzTargetListPageResolutions =
  | (typeof XAmzTargetListPageResolutions)[keyof typeof XAmzTargetListPageResolutions]
  | (string & {});

export const xAmzTargetListPageResolutionsSchema: EnumSchema<XAmzTargetListPageResolutions> =
  s.enumOf<XAmzTargetListPageResolutions>(XAmzTargetListPageResolutions);
