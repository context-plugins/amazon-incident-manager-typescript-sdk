import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pagerDutyIncidentConfigurationSchema,
  type PagerDutyIncidentConfiguration,
} from "./pager-duty-incident-configuration.js";

export type PagerDutyConfiguration = {
  /** The name of the PagerDuty configuration. */
  name: string;
  /**
   * The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either
   * a General Access REST API Key or User Token REST API Key, and other user credentials.
   */
  secretId: string;
  pagerDutyIncidentConfiguration: PagerDutyIncidentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pagerDutyConfigurationSchema: Schema<PagerDutyConfiguration> = s.object<PagerDutyConfiguration>(
  {
    name: s.string(),
    secretId: s.string(),
    pagerDutyIncidentConfiguration: pagerDutyIncidentConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
