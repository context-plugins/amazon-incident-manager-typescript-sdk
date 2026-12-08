import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeactivateContactChannel = {
  SsmContactsDeactivateContactChannel: "SSMContacts.DeactivateContactChannel",
} as const;
export type XAmzTargetDeactivateContactChannel =
  | (typeof XAmzTargetDeactivateContactChannel)[keyof typeof XAmzTargetDeactivateContactChannel]
  | (string & {});

export const xAmzTargetDeactivateContactChannelSchema: EnumSchema<XAmzTargetDeactivateContactChannel> =
  s.enumOf<XAmzTargetDeactivateContactChannel>(XAmzTargetDeactivateContactChannel);
