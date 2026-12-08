import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dynamicSsmParameterValueSchema,
  type DynamicSsmParameterValue,
} from "./dynamic-ssm-parameter-value.js";

export type SsmAutomation = {
  /**
   * The Amazon Resource Name (ARN) of the role that the automation document will assume when
   * running commands.
   */
  roleArn: string;
  /** The automation document's name. */
  documentName: string;
  /** The automation document's version to use when running. */
  documentVersion?: string;
  /**
   * The account that the automation document will be run in. This can be in either the management
   * account or an application account.
   */
  targetAccount?: string;
  /** The key-value pair parameters to use when running the automation document. */
  parameters?: Record<string, unknown>;
  /**
   * The key-value pair to resolve dynamic parameter values when processing a Systems Manager
   * Automation runbook.
   */
  dynamicParameters?: Record<string, DynamicSsmParameterValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmAutomationSchema: Schema<SsmAutomation> = s.object<SsmAutomation>(
  {
    roleArn: s.string(),
    documentName: s.string(),
    documentVersion: s.optional(s.string()),
    targetAccount: s.optional(s.string()),
    parameters: s.optional(s.record(s.string(), s.unknown())),
    dynamicParameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => dynamicSsmParameterValueSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
