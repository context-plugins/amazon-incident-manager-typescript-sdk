import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactChannelResult = {
  /** The Amazon Resource Name (ARN) of the contact channel. */
  contactChannelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactChannelResultSchema: Schema<CreateContactChannelResult> =
  s.object<CreateContactChannelResult>(
    {
      contactChannelArn: s.string(),
      _keysMap: {
        contactChannelArn: "ContactChannelArn",
      },
    },
    { additionalProperties: s.json() },
  );
