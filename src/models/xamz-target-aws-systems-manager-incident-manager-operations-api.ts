import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi = {
  SsmContactsActivateContactChannel: "SSMContacts.ActivateContactChannel",
} as const;
export type XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi =
  | (typeof XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi)[keyof typeof XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi]
  | (string & {});

export const xAmzTargetAwsSystemsManagerIncidentManagerOperationsApiSchema: EnumSchema<XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi> =
  s.enumOf<XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi>(
    XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi,
  );
