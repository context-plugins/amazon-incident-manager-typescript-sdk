import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContactChannel = {
  SsmContactsUpdateContactChannel: "SSMContacts.UpdateContactChannel",
} as const;
export type XAmzTargetUpdateContactChannel =
  | (typeof XAmzTargetUpdateContactChannel)[keyof typeof XAmzTargetUpdateContactChannel]
  | (string & {});

export const xAmzTargetUpdateContactChannelSchema: EnumSchema<XAmzTargetUpdateContactChannel> =
  s.enumOf<XAmzTargetUpdateContactChannel>(XAmzTargetUpdateContactChannel);
