import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChannelTargetInfo = {
  /** The Amazon Resource Name (ARN) of the contact channel. */
  contactChannelId: string;
  /**
   * The number of minutes to wait before retrying to send engagement if the engagement initially
   * failed.
   */
  retryIntervalInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelTargetInfoSchema: Schema<ChannelTargetInfo> = s.object<ChannelTargetInfo>(
  {
    contactChannelId: s.string(),
    retryIntervalInMinutes: s.optional(s.int()),
    _keysMap: {
      contactChannelId: "ContactChannelId",
      retryIntervalInMinutes: "RetryIntervalInMinutes",
    },
  },
  { additionalProperties: s.json() },
);
