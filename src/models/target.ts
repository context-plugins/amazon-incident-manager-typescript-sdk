import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelTargetInfoSchema, type ChannelTargetInfo } from "./channel-target-info.js";
import { contactTargetInfoSchema, type ContactTargetInfo } from "./contact-target-info.js";

export type Target = {
  channelTargetInfo?: ChannelTargetInfo;
  contactTargetInfo?: ContactTargetInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetSchema: Schema<Target> = s.object<Target>(
  {
    channelTargetInfo: s.optional(s.lazy(() => channelTargetInfoSchema)),
    contactTargetInfo: s.optional(s.lazy(() => contactTargetInfoSchema)),
    _keysMap: {
      channelTargetInfo: "ChannelTargetInfo",
      contactTargetInfo: "ContactTargetInfo",
    },
  },
  { additionalProperties: s.json() },
);
