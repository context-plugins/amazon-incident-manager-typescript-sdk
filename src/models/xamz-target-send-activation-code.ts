import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSendActivationCode = {
  SsmContactsSendActivationCode: "SSMContacts.SendActivationCode",
} as const;
export type XAmzTargetSendActivationCode =
  | (typeof XAmzTargetSendActivationCode)[keyof typeof XAmzTargetSendActivationCode]
  | (string & {});

export const xAmzTargetSendActivationCodeSchema: EnumSchema<XAmzTargetSendActivationCode> =
  s.enumOf<XAmzTargetSendActivationCode>(XAmzTargetSendActivationCode);
