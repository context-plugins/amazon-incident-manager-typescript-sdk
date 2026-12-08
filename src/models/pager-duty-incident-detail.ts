import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PagerDutyIncidentDetail = {
  /** The ID of the incident associated with the PagerDuty service for the response plan. */
  id: string;
  /**
   * Indicates whether to resolve the PagerDuty incident when you resolve the associated Incident
   * Manager incident.
   */
  autoResolve?: boolean;
  /**
   * The ID of the Amazon Web Services Secrets Manager secret that stores your PagerDuty key, either
   * a General Access REST API Key or User Token REST API Key, and other user credentials.
   */
  secretId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pagerDutyIncidentDetailSchema: Schema<PagerDutyIncidentDetail> =
  s.object<PagerDutyIncidentDetail>(
    {
      id: s.string(),
      autoResolve: s.optional(s.boolean()),
      secretId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
