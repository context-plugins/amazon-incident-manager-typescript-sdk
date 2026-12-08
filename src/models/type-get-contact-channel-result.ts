import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of contact channel. The type is SMS, VOICE, or EMAIL. */
export const TypeGetContactChannelResult = {
  Sms: "SMS",
  Voice: "VOICE",
  Email: "EMAIL",
} as const;
export type TypeGetContactChannelResult =
  | (typeof TypeGetContactChannelResult)[keyof typeof TypeGetContactChannelResult]
  | (string & {});

export const typeGetContactChannelResultSchema: EnumSchema<TypeGetContactChannelResult> =
  s.enumOf<TypeGetContactChannelResult>(TypeGetContactChannelResult);
