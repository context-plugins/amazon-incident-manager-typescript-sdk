import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueListSchema, type AttributeValueList } from "./attribute-value-list.js";

/** Exactly one member is set. */
export type Condition = {
  /** Before the specified timestamp */
  before?: string;
  /** After the specified timestamp. */
  after?: string;
  /** Exactly one member is set. */
  equals?: AttributeValueList;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionSchema: Schema<Condition> = s.object<Condition>(
  {
    before: s.optional(s.string()),
    after: s.optional(s.string()),
    equals: s.optional(s.lazy(() => attributeValueListSchema)),
  },
  { additionalProperties: s.json() },
);
