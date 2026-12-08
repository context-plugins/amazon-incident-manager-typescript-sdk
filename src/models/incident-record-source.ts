import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncidentRecordSource = {
  /** The principal that started the incident. */
  createdBy: string;
  /**
   * The service principal that assumed the role specified in createdBy. If no service principal
   * assumed the role this will be left blank.
   */
  invokedBy?: string;
  /** The resource that caused the incident to be created. */
  resourceArn?: string;
  /**
   * The service that started the incident. This can be manually created from Incident Manager,
   * automatically created using an Amazon CloudWatch alarm, or Amazon EventBridge event.
   */
  source: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incidentRecordSourceSchema: Schema<IncidentRecordSource> = s.object<IncidentRecordSource>(
  {
    createdBy: s.string(),
    invokedBy: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    source: s.string(),
  },
  { additionalProperties: s.json() },
);
