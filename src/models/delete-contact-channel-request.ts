import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteContactChannelRequest = {
  /** The Amazon Resource Name (ARN) of the contact channel. */
  contactChannelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteContactChannelRequestSchema: Schema<DeleteContactChannelRequest> =
  s.object<DeleteContactChannelRequest>(
    {
      contactChannelId: s.string(),
      _keysMap: {
        contactChannelId: "ContactChannelId",
      },
    },
    { additionalProperties: s.json() },
  );
