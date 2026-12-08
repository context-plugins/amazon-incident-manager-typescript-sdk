import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemIdentifierSchema, type ItemIdentifier } from "./item-identifier.js";

export type RelatedItem = {
  identifier: ItemIdentifier;
  /** The title of the related item. */
  title?: string;
  /**
   * A unique ID for a RelatedItem. Don't specify this parameter when you add a RelatedItem by using
   * the UpdateRelatedItems API action.
   */
  generatedId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedItemSchema: Schema<RelatedItem> = s.object<RelatedItem>(
  {
    identifier: itemIdentifierSchema,
    title: s.optional(s.string()),
    generatedId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
