import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantOwbjtgSchema, type TypeVariantOwbjtg } from "./type-variant-owbjtg.js";

export type ListContactsRequest = {
  /** The pagination token to continue to the next page of results. */
  nextToken?: string;
  /** The maximum number of contacts and escalation plans per page of results. */
  maxResults?: number;
  /** Used to list only contacts who's aliases start with the specified prefix. */
  aliasPrefix?: string;
  /** The type of contact. */
  type?: TypeVariantOwbjtg;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactsRequestSchema: Schema<ListContactsRequest> = s.object<ListContactsRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    aliasPrefix: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeVariantOwbjtgSchema)),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
      aliasPrefix: "AliasPrefix",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
