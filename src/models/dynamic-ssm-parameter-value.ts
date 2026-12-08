import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type DynamicSsmParameterValue = {
  /** Variable dynamic parameters. A parameter value is determined when an incident is created. */
  variable?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamicSsmParameterValueSchema: Schema<DynamicSsmParameterValue> =
  s.object<DynamicSsmParameterValue>(
    {
      variable: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
