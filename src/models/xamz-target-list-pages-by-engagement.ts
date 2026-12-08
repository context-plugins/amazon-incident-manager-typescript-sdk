import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPagesByEngagement = {
  SsmContactsListPagesByEngagement: "SSMContacts.ListPagesByEngagement",
} as const;
export type XAmzTargetListPagesByEngagement =
  | (typeof XAmzTargetListPagesByEngagement)[keyof typeof XAmzTargetListPagesByEngagement]
  | (string & {});

export const xAmzTargetListPagesByEngagementSchema: EnumSchema<XAmzTargetListPagesByEngagement> =
  s.enumOf<XAmzTargetListPagesByEngagement>(XAmzTargetListPagesByEngagement);
