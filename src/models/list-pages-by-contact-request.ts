import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPagesByContactRequest = {
  /** The Amazon Resource Name (ARN) of the contact you are retrieving engagements for. */
  contactId: string;
  /** The pagination token to continue to the next page of results. */
  nextToken?: string;
  /** The maximum number of engagements to contact channels to list per page of results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPagesByContactRequestSchema: Schema<ListPagesByContactRequest> =
  s.object<ListPagesByContactRequest>(
    {
      contactId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        contactId: "ContactId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
