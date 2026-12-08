import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemIdentifierSchema, type ItemIdentifier } from "./item-identifier.js";
import { relatedItemSchema, type RelatedItem } from "./related-item.js";

/** Exactly one member is set. */
export type RelatedItemsUpdate = {
  itemToAdd?: RelatedItem;
  itemToRemove?: ItemIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedItemsUpdateSchema: Schema<RelatedItemsUpdate> = s.object<RelatedItemsUpdate>(
  {
    itemToAdd: s.optional(s.lazy(() => relatedItemSchema)),
    itemToRemove: s.optional(s.lazy(() => itemIdentifierSchema)),
  },
  { additionalProperties: s.json() },
);
