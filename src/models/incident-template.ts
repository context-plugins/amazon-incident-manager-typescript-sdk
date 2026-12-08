import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationTargetItemSchema, type NotificationTargetItem } from "./notification-target-item.js";

export type IncidentTemplate = {
  /** The title of the incident. */
  title: string;
  /**
   * The impact of the incident on your customers and applications. Supported impact codes 1 -
   * Critical 2 - High 3 - Medium 4 - Low 5 - No Impact
   */
  impact: number;
  /**
   * The summary of the incident. The summary is a brief synopsis of what occurred, what's currently
   * happening, and context.
   */
  summary?: string;
  /**
   * The string Incident Manager uses to prevent the same root cause from creating multiple
   * incidents in the same account. A deduplication string is a term or phrase the system uses to
   * check for duplicate incidents. If you specify a deduplication string, Incident Manager searches
   * for open incidents that contain the same string in the dedupeString field when it creates the
   * incident. If a duplicate is detected, Incident Manager deduplicates the newer incident into the
   * existing incident. By default, Incident Manager automatically deduplicates multiple incidents
   * created by the same Amazon CloudWatch al
   */
  dedupeString?: string;
  /** The Amazon SNS targets that are notified when updates are made to an incident. */
  notificationTargets?: NotificationTargetItem[];
  /**
   * Tags to assign to the template. When the StartIncident API action is called, Incident Manager
   * assigns the tags specified in the template to the incident.
   */
  incidentTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incidentTemplateSchema: Schema<IncidentTemplate> = s.object<IncidentTemplate>(
  {
    title: s.string(),
    impact: s.int(),
    summary: s.optional(s.string()),
    dedupeString: s.optional(s.string()),
    notificationTargets: s.optional(s.array(s.lazy(() => notificationTargetItemSchema))),
    incidentTags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
