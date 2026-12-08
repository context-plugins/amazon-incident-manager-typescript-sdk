import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A Boolean value indicating if the contact channel has been activated or not. */
export const ActivationStatusGetContactChannelResult = {
  Activated: "ACTIVATED",
  NotActivated: "NOT_ACTIVATED",
} as const;
export type ActivationStatusGetContactChannelResult =
  | (typeof ActivationStatusGetContactChannelResult)[keyof typeof ActivationStatusGetContactChannelResult]
  | (string & {});

export const activationStatusGetContactChannelResultSchema: EnumSchema<ActivationStatusGetContactChannelResult> =
  s.enumOf<ActivationStatusGetContactChannelResult>(ActivationStatusGetContactChannelResult);
