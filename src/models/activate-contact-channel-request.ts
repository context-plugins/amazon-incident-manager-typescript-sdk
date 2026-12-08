import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActivateContactChannelRequest = {
  /** The Amazon Resource Name (ARN) of the contact channel. */
  contactChannelId: string;
  /** The code sent to the contact channel when it was created in the contact. */
  activationCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activateContactChannelRequestSchema: Schema<ActivateContactChannelRequest> =
  s.object<ActivateContactChannelRequest>(
    {
      contactChannelId: s.string(),
      activationCode: s.string(),
      _keysMap: {
        contactChannelId: "ContactChannelId",
        activationCode: "ActivationCode",
      },
    },
    { additionalProperties: s.json() },
  );
