import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PagerDutyIncidentConfiguration = {
  /**
   * The ID of the PagerDuty service that the response plan associates with an incident when it
   * launches.
   */
  serviceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pagerDutyIncidentConfigurationSchema: Schema<PagerDutyIncidentConfiguration> =
  s.object<PagerDutyIncidentConfiguration>(
    {
      serviceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
