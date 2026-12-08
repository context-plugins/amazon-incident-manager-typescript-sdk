import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSystemsManagerIncidentManagerTagsApi = {
  SsmContactsListTagsForResource: "SSMContacts.ListTagsForResource",
} as const;
export type XAmzTargetAwsSystemsManagerIncidentManagerTagsApi =
  | (typeof XAmzTargetAwsSystemsManagerIncidentManagerTagsApi)[keyof typeof XAmzTargetAwsSystemsManagerIncidentManagerTagsApi]
  | (string & {});

export const xAmzTargetAwsSystemsManagerIncidentManagerTagsApiSchema: EnumSchema<XAmzTargetAwsSystemsManagerIncidentManagerTagsApi> =
  s.enumOf<XAmzTargetAwsSystemsManagerIncidentManagerTagsApi>(
    XAmzTargetAwsSystemsManagerIncidentManagerTagsApi,
  );
