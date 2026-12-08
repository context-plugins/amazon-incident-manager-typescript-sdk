import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A Boolean value describing if the contact channel has been activated or not. If the contact
 * channel isn't activated, Incident Manager can't engage the contact through it.
 */
export const ActivationStatus = {
  Activated: "ACTIVATED",
  NotActivated: "NOT_ACTIVATED",
} as const;
export type ActivationStatus = (typeof ActivationStatus)[keyof typeof ActivationStatus] | (string & {});

export const activationStatusSchema: EnumSchema<ActivationStatus> =
  s.enumOf<ActivationStatus>(ActivationStatus);
