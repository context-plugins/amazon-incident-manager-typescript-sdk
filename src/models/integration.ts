import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pagerDutyConfigurationSchema, type PagerDutyConfiguration } from "./pager-duty-configuration.js";

/** Exactly one member is set. */
export type Integration = {
  pagerDutyConfiguration?: PagerDutyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationSchema: Schema<Integration> = s.object<Integration>(
  {
    pagerDutyConfiguration: s.optional(s.lazy(() => pagerDutyConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
