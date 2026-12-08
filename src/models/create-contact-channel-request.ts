import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactChannelAddressSchema, type ContactChannelAddress } from "./contact-channel-address.js";
import {
  typeCreateContactChannelRequestSchema,
  type TypeCreateContactChannelRequest,
} from "./type-create-contact-channel-request.js";

export type CreateContactChannelRequest = {
  /** The Amazon Resource Name (ARN) of the contact you are adding the contact channel to. */
  contactId: string;
  /** The name of the contact channel. */
  name: string;
  /** Incident Manager supports three types of contact channels: SMS VOICE EMAIL */
  type: TypeCreateContactChannelRequest;
  deliveryAddress: ContactChannelAddress;
  /**
   * If you want to activate the channel at a later time, you can choose to defer activation.
   * Incident Manager can't engage your contact channel until it has been activated.
   */
  deferActivation?: boolean;
  /** A token ensuring that the operation is called only once with the specified details. */
  idempotencyToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactChannelRequestSchema: Schema<CreateContactChannelRequest> =
  s.object<CreateContactChannelRequest>(
    {
      contactId: s.string(),
      name: s.string(),
      type: typeCreateContactChannelRequestSchema,
      deliveryAddress: contactChannelAddressSchema,
      deferActivation: s.optional(s.boolean()),
      idempotencyToken: s.optional(s.string()),
      _keysMap: {
        contactId: "ContactId",
        name: "Name",
        type: "Type",
        deliveryAddress: "DeliveryAddress",
        deferActivation: "DeferActivation",
        idempotencyToken: "IdempotencyToken",
      },
    },
    { additionalProperties: s.json() },
  );
