import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemValueSchema, type ItemValue } from "./item-value.js";

export type ItemIdentifier = {
  /** Exactly one member is set. */
  value: ItemValue;
  /** The type of related item. */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemIdentifierSchema: Schema<ItemIdentifier> = s.object<ItemIdentifier>(
  {
    value: itemValueSchema,
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
