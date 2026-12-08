import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of contact. PERSONAL: A single, individual contact. ESCALATION: An escalation plan.
 * ONCALL_SCHEDULE: An on-call schedule.
 */
export const Type = {
  Personal: "PERSONAL",
  Escalation: "ESCALATION",
  OncallSchedule: "ONCALL_SCHEDULE",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
