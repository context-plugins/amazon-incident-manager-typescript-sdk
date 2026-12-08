import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ssmAutomationSchema, type SsmAutomation } from "./ssm-automation.js";

/** Exactly one member is set. */
export type Action = {
  ssmAutomation?: SsmAutomation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSchema: Schema<Action> = s.object<Action>(
  {
    ssmAutomation: s.optional(s.lazy(() => ssmAutomationSchema)),
  },
  { additionalProperties: s.json() },
);
