import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi = {
  SsmContactsCreateContactChannel: "SSMContacts.CreateContactChannel",
} as const;
export type XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi =
  | (typeof XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi)[keyof typeof XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi]
  | (string & {});

export const xAmzTargetAwsSystemsManagerIncidentManagerContactChannelApiSchema: EnumSchema<XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi> =
  s.enumOf<XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi>(
    XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi,
  );
