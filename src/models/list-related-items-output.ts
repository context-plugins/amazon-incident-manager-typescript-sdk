import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemSchema, type RelatedItem } from "./related-item.js";

export type ListRelatedItemsOutput = {
  /** Details about each related item. */
  relatedItems: RelatedItem[];
  /**
   * The pagination token to use when requesting the next set of items. If there are no additional
   * items to return, the string is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRelatedItemsOutputSchema: Schema<ListRelatedItemsOutput> = s.object<ListRelatedItemsOutput>(
  {
    relatedItems: s.array(s.lazy(() => relatedItemSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
