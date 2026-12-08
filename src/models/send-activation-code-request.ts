import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendActivationCodeRequest = {
  /** The Amazon Resource Name (ARN) of the contact channel. */
  contactChannelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendActivationCodeRequestSchema: Schema<SendActivationCodeRequest> =
  s.object<SendActivationCodeRequest>(
    {
      contactChannelId: s.string(),
      _keysMap: {
        contactChannelId: "ContactChannelId",
      },
    },
    { additionalProperties: s.json() },
  );
