import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Incident Manager supports three types of contact channels: SMS VOICE EMAIL */
export const TypeCreateContactChannelRequest = {
  Sms: "SMS",
  Voice: "VOICE",
  Email: "EMAIL",
} as const;
export type TypeCreateContactChannelRequest =
  | (typeof TypeCreateContactChannelRequest)[keyof typeof TypeCreateContactChannelRequest]
  | (string & {});

export const typeCreateContactChannelRequestSchema: EnumSchema<TypeCreateContactChannelRequest> =
  s.enumOf<TypeCreateContactChannelRequest>(TypeCreateContactChannelRequest);
