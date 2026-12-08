import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContactChannel = {
  SsmContactsGetContactChannel: "SSMContacts.GetContactChannel",
} as const;
export type XAmzTargetGetContactChannel =
  | (typeof XAmzTargetGetContactChannel)[keyof typeof XAmzTargetGetContactChannel]
  | (string & {});

export const xAmzTargetGetContactChannelSchema: EnumSchema<XAmzTargetGetContactChannel> =
  s.enumOf<XAmzTargetGetContactChannel>(XAmzTargetGetContactChannel);
