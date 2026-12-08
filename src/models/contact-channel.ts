import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activationStatusSchema, type ActivationStatus } from "./activation-status.js";
import { contactChannelAddressSchema, type ContactChannelAddress } from "./contact-channel-address.js";
import {
  typeAwsSystemsManagerIncidentManagerContactChannelApiSchema,
  type TypeAwsSystemsManagerIncidentManagerContactChannelApi,
} from "./type-aws-systems-manager-incident-manager-contact-channel-api.js";

export type ContactChannel = {
  /** The Amazon Resource Name (ARN) of the contact channel. */
  contactChannelArn: string;
  /** The ARN of the contact that contains the contact channel. */
  contactArn: string;
  /** The name of the contact channel. */
  name: string;
  /**
   * The type of the contact channel. Incident Manager supports three contact methods: SMS VOICE
   * EMAIL
   */
  type?: TypeAwsSystemsManagerIncidentManagerContactChannelApi;
  deliveryAddress: ContactChannelAddress;
  /**
   * A Boolean value describing if the contact channel has been activated or not. If the contact
   * channel isn't activated, Incident Manager can't engage the contact through it.
   */
  activationStatus: ActivationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactChannelSchema: Schema<ContactChannel> = s.object<ContactChannel>(
  {
    contactChannelArn: s.string(),
    contactArn: s.string(),
    name: s.string(),
    type: s.optional(s.lazy(() => typeAwsSystemsManagerIncidentManagerContactChannelApiSchema)),
    deliveryAddress: contactChannelAddressSchema,
    activationStatus: activationStatusSchema,
    _keysMap: {
      contactChannelArn: "ContactChannelArn",
      contactArn: "ContactArn",
      name: "Name",
      type: "Type",
      deliveryAddress: "DeliveryAddress",
      activationStatus: "ActivationStatus",
    },
  },
  { additionalProperties: s.json() },
);
