import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AutomationExecution = {
  /** The Amazon Resource Name (ARN) of the automation process. */
  ssmExecutionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationExecutionSchema: Schema<AutomationExecution> = s.object<AutomationExecution>(
  {
    ssmExecutionArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
