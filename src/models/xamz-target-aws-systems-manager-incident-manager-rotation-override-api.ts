import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi = {
  SsmContactsCreateRotationOverride: "SSMContacts.CreateRotationOverride",
} as const;
export type XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi =
  | (typeof XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi)[keyof typeof XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi]
  | (string & {});

export const xAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApiSchema: EnumSchema<XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi> =
  s.enumOf<XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi>(
    XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi,
  );
