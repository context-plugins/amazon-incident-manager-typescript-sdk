import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incidentRecordSourceSchema, type IncidentRecordSource } from "./incident-record-source.js";

export type IncidentRecordSummary = {
  /** The Amazon Resource Name (ARN) of the incident. */
  arn: string;
  /**
   * The title of the incident. This value is either provided by the response plan or overwritten on
   * creation.
   */
  title: string;
  /** The current status of the incident. */
  status: string;
  /** Defines the impact to customers and applications. */
  impact: number;
  /** The timestamp for when the incident was created. */
  creationTime: string;
  /** The timestamp for when the incident was resolved. */
  resolvedTime?: string;
  incidentRecordSource: IncidentRecordSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incidentRecordSummarySchema: Schema<IncidentRecordSummary> = s.object<IncidentRecordSummary>(
  {
    arn: s.string(),
    title: s.string(),
    status: s.string(),
    impact: s.int(),
    creationTime: s.string(),
    resolvedTime: s.optional(s.string()),
    incidentRecordSource: incidentRecordSourceSchema,
  },
  { additionalProperties: s.json() },
);
