import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSchema, type Contact } from "./contact.js";

export type ListContactsResult = {
  /** The pagination token to continue to the next page of results. */
  nextToken?: string;
  /** A list of the contacts and escalation plans in your Incident Manager account. */
  contacts?: Contact[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactsResultSchema: Schema<ListContactsResult> = s.object<ListContactsResult>(
  {
    nextToken: s.optional(s.string()),
    contacts: s.optional(s.array(s.lazy(() => contactSchema))),
    _keysMap: {
      nextToken: "NextToken",
      contacts: "Contacts",
    },
  },
  { additionalProperties: s.json() },
);
