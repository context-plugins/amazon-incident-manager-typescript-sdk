import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi = {
  SsmContactsDescribeEngagement: "SSMContacts.DescribeEngagement",
} as const;
export type XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi =
  | (typeof XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi)[keyof typeof XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi]
  | (string & {});

export const xAmzTargetAwsSystemsManagerIncidentManagerEngagementApiSchema: EnumSchema<XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi> =
  s.enumOf<XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi>(
    XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi,
  );
