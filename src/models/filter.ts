import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";

export type Filter = {
  /** The key that you're filtering on. */
  key: string;
  /** Exactly one member is set. */
  condition: Condition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    key: s.string(),
    condition: conditionSchema,
  },
  { additionalProperties: s.json() },
);
