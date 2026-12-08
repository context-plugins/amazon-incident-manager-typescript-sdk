import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartEngagement = {
  SsmContactsStartEngagement: "SSMContacts.StartEngagement",
} as const;
export type XAmzTargetStartEngagement =
  | (typeof XAmzTargetStartEngagement)[keyof typeof XAmzTargetStartEngagement]
  | (string & {});

export const xAmzTargetStartEngagementSchema: EnumSchema<XAmzTargetStartEngagement> =
  s.enumOf<XAmzTargetStartEngagement>(XAmzTargetStartEngagement);
