import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the contact channel. Incident Manager supports three contact methods: SMS VOICE EMAIL
 */
export const TypeAwsSystemsManagerIncidentManagerContactChannelApi = {
  Sms: "SMS",
  Voice: "VOICE",
  Email: "EMAIL",
} as const;
export type TypeAwsSystemsManagerIncidentManagerContactChannelApi =
  | (typeof TypeAwsSystemsManagerIncidentManagerContactChannelApi)[keyof typeof TypeAwsSystemsManagerIncidentManagerContactChannelApi]
  | (string & {});

export const typeAwsSystemsManagerIncidentManagerContactChannelApiSchema: EnumSchema<TypeAwsSystemsManagerIncidentManagerContactChannelApi> =
  s.enumOf<TypeAwsSystemsManagerIncidentManagerContactChannelApi>(
    TypeAwsSystemsManagerIncidentManagerContactChannelApi,
  );
