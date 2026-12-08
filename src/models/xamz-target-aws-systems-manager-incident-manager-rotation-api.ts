import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSystemsManagerIncidentManagerRotationApi = {
  SsmContactsCreateRotation: "SSMContacts.CreateRotation",
} as const;
export type XAmzTargetAwsSystemsManagerIncidentManagerRotationApi =
  | (typeof XAmzTargetAwsSystemsManagerIncidentManagerRotationApi)[keyof typeof XAmzTargetAwsSystemsManagerIncidentManagerRotationApi]
  | (string & {});

export const xAmzTargetAwsSystemsManagerIncidentManagerRotationApiSchema: EnumSchema<XAmzTargetAwsSystemsManagerIncidentManagerRotationApi> =
  s.enumOf<XAmzTargetAwsSystemsManagerIncidentManagerRotationApi>(
    XAmzTargetAwsSystemsManagerIncidentManagerRotationApi,
  );
