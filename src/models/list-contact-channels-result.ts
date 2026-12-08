import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactChannelSchema, type ContactChannel } from "./contact-channel.js";

export type ListContactChannelsResult = {
  /** The pagination token to continue to the next page of results. */
  nextToken?: string;
  /** A list of contact channels related to the specified contact. */
  contactChannels: ContactChannel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactChannelsResultSchema: Schema<ListContactChannelsResult> =
  s.object<ListContactChannelsResult>(
    {
      nextToken: s.optional(s.string()),
      contactChannels: s.array(s.lazy(() => contactChannelSchema)),
      _keysMap: {
        nextToken: "NextToken",
        contactChannels: "ContactChannels",
      },
    },
    { additionalProperties: s.json() },
  );
