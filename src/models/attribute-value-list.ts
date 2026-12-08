import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AttributeValueList = {
  /** The list of string values that the filter matches. */
  stringValues?: string[];
  /** The list of integer values that the filter matches. */
  integerValues?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeValueListSchema: Schema<AttributeValueList> = s.object<AttributeValueList>(
  {
    stringValues: s.optional(s.array(s.string())),
    integerValues: s.optional(s.array(s.int())),
  },
  { additionalProperties: s.json() },
);
