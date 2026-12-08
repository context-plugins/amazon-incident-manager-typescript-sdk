import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeactivateContactChannelRequest = {
  /** The Amazon Resource Name (ARN) of the contact channel you're deactivating. */
  contactChannelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deactivateContactChannelRequestSchema: Schema<DeactivateContactChannelRequest> =
  s.object<DeactivateContactChannelRequest>(
    {
      contactChannelId: s.string(),
      _keysMap: {
        contactChannelId: "ContactChannelId",
      },
    },
    { additionalProperties: s.json() },
  );
