import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ShiftDetails = {
  /**
   * The Amazon Resources Names (ARNs) of the contacts who were replaced in a shift when an override
   * was created. If the override is deleted, these contacts are restored to the shift.
   */
  overriddenContactIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shiftDetailsSchema: Schema<ShiftDetails> = s.object<ShiftDetails>(
  {
    overriddenContactIds: s.array(s.string()),
    _keysMap: {
      overriddenContactIds: "OverriddenContactIds",
    },
  },
  { additionalProperties: s.json() },
);
