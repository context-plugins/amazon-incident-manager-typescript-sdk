import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopEngagement = {
  SsmContactsStopEngagement: "SSMContacts.StopEngagement",
} as const;
export type XAmzTargetStopEngagement =
  | (typeof XAmzTargetStopEngagement)[keyof typeof XAmzTargetStopEngagement]
  | (string & {});

export const xAmzTargetStopEngagementSchema: EnumSchema<XAmzTargetStopEngagement> =
  s.enumOf<XAmzTargetStopEngagement>(XAmzTargetStopEngagement);
