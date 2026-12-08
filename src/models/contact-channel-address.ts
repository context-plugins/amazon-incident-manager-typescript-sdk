import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactChannelAddress = {
  /**
   * The format is dependent on the type of the contact channel. The following are the expected
   * formats: SMS - '+' followed by the country code and phone number VOICE - '+' followed by the
   * country code and phone number EMAIL - any standard email format
   */
  simpleAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactChannelAddressSchema: Schema<ContactChannelAddress> = s.object<ContactChannelAddress>(
  {
    simpleAddress: s.optional(s.string()),
    _keysMap: {
      simpleAddress: "SimpleAddress",
    },
  },
  { additionalProperties: s.json() },
);
