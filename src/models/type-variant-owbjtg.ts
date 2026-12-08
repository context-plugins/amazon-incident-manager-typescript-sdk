import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of contact. */
export const TypeVariantOwbjtg = {
  Personal: "PERSONAL",
  Escalation: "ESCALATION",
  OncallSchedule: "ONCALL_SCHEDULE",
} as const;
export type TypeVariantOwbjtg = (typeof TypeVariantOwbjtg)[keyof typeof TypeVariantOwbjtg] | (string & {});

export const typeVariantOwbjtgSchema: EnumSchema<TypeVariantOwbjtg> =
  s.enumOf<TypeVariantOwbjtg>(TypeVariantOwbjtg);
