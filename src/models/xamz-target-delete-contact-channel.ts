import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteContactChannel = {
  SsmContactsDeleteContactChannel: "SSMContacts.DeleteContactChannel",
} as const;
export type XAmzTargetDeleteContactChannel =
  | (typeof XAmzTargetDeleteContactChannel)[keyof typeof XAmzTargetDeleteContactChannel]
  | (string & {});

export const xAmzTargetDeleteContactChannelSchema: EnumSchema<XAmzTargetDeleteContactChannel> =
  s.enumOf<XAmzTargetDeleteContactChannel>(XAmzTargetDeleteContactChannel);
