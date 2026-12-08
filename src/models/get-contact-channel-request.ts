import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContactChannelRequest = {
  /** The Amazon Resource Name (ARN) of the contact channel you want information about. */
  contactChannelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContactChannelRequestSchema: Schema<GetContactChannelRequest> =
  s.object<GetContactChannelRequest>(
    {
      contactChannelId: s.string(),
      _keysMap: {
        contactChannelId: "ContactChannelId",
      },
    },
    { additionalProperties: s.json() },
  );
