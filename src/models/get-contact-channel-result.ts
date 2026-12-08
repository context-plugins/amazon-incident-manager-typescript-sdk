import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  activationStatusGetContactChannelResultSchema,
  type ActivationStatusGetContactChannelResult,
} from "./activation-status-get-contact-channel-result.js";
import { contactChannelAddressSchema, type ContactChannelAddress } from "./contact-channel-address.js";
import {
  typeGetContactChannelResultSchema,
  type TypeGetContactChannelResult,
} from "./type-get-contact-channel-result.js";

export type GetContactChannelResult = {
  /** The ARN of the contact that the channel belongs to. */
  contactArn: string;
  /** The ARN of the contact channel. */
  contactChannelArn: string;
  /** The name of the contact channel */
  name: string;
  /** The type of contact channel. The type is SMS, VOICE, or EMAIL. */
  type: TypeGetContactChannelResult;
  deliveryAddress: ContactChannelAddress;
  /** A Boolean value indicating if the contact channel has been activated or not. */
  activationStatus?: ActivationStatusGetContactChannelResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContactChannelResultSchema: Schema<GetContactChannelResult> =
  s.object<GetContactChannelResult>(
    {
      contactArn: s.string(),
      contactChannelArn: s.string(),
      name: s.string(),
      type: typeGetContactChannelResultSchema,
      deliveryAddress: contactChannelAddressSchema,
      activationStatus: s.optional(s.lazy(() => activationStatusGetContactChannelResultSchema)),
      _keysMap: {
        contactArn: "ContactArn",
        contactChannelArn: "ContactChannelArn",
        name: "Name",
        type: "Type",
        deliveryAddress: "DeliveryAddress",
        activationStatus: "ActivationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
