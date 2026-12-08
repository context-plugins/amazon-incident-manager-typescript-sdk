import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reason the request failed validation */
export const Reason = {
  UnknownOperation: "UNKNOWN_OPERATION",
  CannotParse: "CANNOT_PARSE",
  FieldValidationFailed: "FIELD_VALIDATION_FAILED",
  Other: "OTHER",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
