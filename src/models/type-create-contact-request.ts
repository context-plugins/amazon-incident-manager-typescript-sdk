import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of contact to create. PERSONAL: A single, individual contact. ESCALATION: An escalation
 * plan. ONCALL_SCHEDULE: An on-call schedule.
 */
export const TypeCreateContactRequest = {
  Personal: "PERSONAL",
  Escalation: "ESCALATION",
  OncallSchedule: "ONCALL_SCHEDULE",
} as const;
export type TypeCreateContactRequest =
  | (typeof TypeCreateContactRequest)[keyof typeof TypeCreateContactRequest]
  | (string & {});

export const typeCreateContactRequestSchema: EnumSchema<TypeCreateContactRequest> =
  s.enumOf<TypeCreateContactRequest>(TypeCreateContactRequest);
