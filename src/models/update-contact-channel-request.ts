import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactChannelAddressSchema, type ContactChannelAddress } from "./contact-channel-address.js";

export type UpdateContactChannelRequest = {
  /** The Amazon Resource Name (ARN) of the contact channel you want to update. */
  contactChannelId: string;
  /** The name of the contact channel. */
  name?: string;
  deliveryAddress?: ContactChannelAddress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContactChannelRequestSchema: Schema<UpdateContactChannelRequest> =
  s.object<UpdateContactChannelRequest>(
    {
      contactChannelId: s.string(),
      name: s.optional(s.string()),
      deliveryAddress: s.optional(s.lazy(() => contactChannelAddressSchema)),
      _keysMap: {
        contactChannelId: "ContactChannelId",
        name: "Name",
        deliveryAddress: "DeliveryAddress",
      },
    },
    { additionalProperties: s.json() },
  );
