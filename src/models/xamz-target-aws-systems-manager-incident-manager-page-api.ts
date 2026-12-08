import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSystemsManagerIncidentManagerPageApi = {
  SsmContactsAcceptPage: "SSMContacts.AcceptPage",
} as const;
export type XAmzTargetAwsSystemsManagerIncidentManagerPageApi =
  | (typeof XAmzTargetAwsSystemsManagerIncidentManagerPageApi)[keyof typeof XAmzTargetAwsSystemsManagerIncidentManagerPageApi]
  | (string & {});

export const xAmzTargetAwsSystemsManagerIncidentManagerPageApiSchema: EnumSchema<XAmzTargetAwsSystemsManagerIncidentManagerPageApi> =
  s.enumOf<XAmzTargetAwsSystemsManagerIncidentManagerPageApi>(
    XAmzTargetAwsSystemsManagerIncidentManagerPageApi,
  );
