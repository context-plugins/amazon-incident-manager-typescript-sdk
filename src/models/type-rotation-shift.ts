import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of shift rotation. */
export const TypeRotationShift = {
  Regular: "REGULAR",
  Overridden: "OVERRIDDEN",
} as const;
export type TypeRotationShift = (typeof TypeRotationShift)[keyof typeof TypeRotationShift] | (string & {});

export const typeRotationShiftSchema: EnumSchema<TypeRotationShift> =
  s.enumOf<TypeRotationShift>(TypeRotationShift);
