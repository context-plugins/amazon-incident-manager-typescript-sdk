import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottlingException = {
  message: string;
  /** Originating service code */
  serviceCode: string;
  /** Originating quota code */
  quotaCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingExceptionSchema: Schema<ThrottlingException> = s.object<ThrottlingException>(
  {
    message: s.string(),
    serviceCode: s.string(),
    quotaCode: s.string(),
  },
  { additionalProperties: s.json() },
);
